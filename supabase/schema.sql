-- Schéma Supabase de Fahhemni (paiement par virement + reçu validé à la main).
-- À exécuter dans Supabase > SQL Editor, puis exécuter seed_lessons.sql.
-- Ce fichier peut être relancé sans danger, y compris si une ancienne version a déjà été exécutée.

create extension if not exists pgcrypto;

-- 1. Tables ---------------------------------------------------------------
create table if not exists public.subscriptions (
  user_id        uuid primary key references auth.users(id) on delete cascade,
  plan           text not null check (plan in ('monthly', 'annual')),
  active_until   timestamptz not null,
  renew_reminder boolean not null default true,
  updated_at     timestamptz not null default now()
);

create table if not exists public.payments (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  plan            text not null check (plan in ('monthly', 'annual')),
  amount_millimes integer not null,
  status          text not null default 'pending',
  created_at      timestamptz not null default now(),
  paid_at         timestamptz
);
alter table public.payments alter column user_id set default auth.uid();
-- Remise à niveau depuis une ancienne version (Konnect / Flouci)
alter table public.payments add column if not exists email        text;
alter table public.payments add column if not exists receipt_path text;
alter table public.payments add column if not exists admin_note   text;
alter table public.payments add column if not exists reviewed_at  timestamptz;
alter table public.payments drop column if exists provider_ref;
alter table public.payments drop column if exists konnect_ref;
alter table public.payments drop constraint if exists payments_status_check;
alter table public.payments add constraint payments_status_check check (status in ('pending', 'paid', 'rejected', 'failed'));
drop function if exists public.activate_payment(text);
drop function if exists public.activate_payment(text, integer);

-- Un seul reçu en attente par élève à la fois
create unique index if not exists payments_one_pending on public.payments (user_id) where status = 'pending';

create table if not exists public.lessons (
  id      text primary key,
  content jsonb not null,
  classes text[] not null default '{}'   -- classes concernées, au format 'niveau|section' (ex. '3|info')
);
alter table public.lessons add column if not exists classes text[] not null default '{}';

-- Administrateurs (toi). Ajoute-toi avec :
--   insert into public.admins (user_id) select id from auth.users where email = 'ton@email';
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

-- Fiche de l'élève, remplie à l'inscription (nom, prénom, téléphone, classe)
create table if not exists public.profiles (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  first_name text,
  last_name  text,
  phone      text,
  email      text,
  level      text check (level in ('2', '3', '4')),
  section    text check (section in ('sci', 'info', 'eco')),
  created_at timestamptz not null default now()
);

-- Essai gratuit de 3 jours (un chapitre offert par classe). Les comptes créés avant cette option n'y ont pas droit.
alter table public.profiles add column if not exists trial_eligible boolean not null default false;
alter table public.profiles add column if not exists trial_ends_at timestamptz;
alter table public.profiles add column if not exists trial_end_notified boolean not null default false;

-- 2. Fonctions utilitaires ---------------------------------------------------
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins a where a.user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create or replace function public.has_access()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.subscriptions s
    where s.user_id = auth.uid() and s.active_until > now()
  );
$$;
revoke all on function public.has_access() from public, anon;
grant execute on function public.has_access() to authenticated;

-- Chapitre offert pendant l'essai, selon la classe
create or replace function public.trial_lesson(p_level text, p_section text)
returns text language sql immutable as $$
  select case p_level || '|' || p_section
    when '2|sci'  then 'info-operations'
    when '2|info' then 'info-operations'
    when '3|info' then 'info-arith'
    when '3|sci'  then 'info-tableaux'
    when '4|sci'  then 'info-tri-bulles'
    when '4|info' then 'info-tri-bulles'
    when '4|eco'  then 'info-access-1'
  end
$$;

-- Référence de virement : un code court et stable par élève (ex. FH-3A9C1), à écrire dans le motif du virement.
alter table public.payments add column if not exists reference text;
create or replace function public.payment_ref(p_user uuid)
returns text language sql immutable as $$ select 'FH-' || upper(substr(md5('fahhemni:' || p_user::text), 1, 5)) $$;
update public.payments set reference = public.payment_ref(user_id) where reference is null;

-- L'e-mail est copié depuis le compte (l'élève ne peut pas le falsifier)
create or replace function public.payments_fill_email()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.email := (select u.email from auth.users u where u.id = new.user_id);
  new.reference := public.payment_ref(new.user_id);
  return new;
end;
$$;
drop trigger if exists payments_fill_email on public.payments;
create trigger payments_fill_email before insert on public.payments
  for each row execute function public.payments_fill_email();

-- Droits d'accès à l'API : sans ces lignes, Supabase répond « permission denied for table ».
-- Les règles RLS ci-dessous limitent ensuite ce que chaque élève peut vraiment lire ou écrire.
grant usage on schema public to anon, authenticated, service_role;
grant select on public.subscriptions to authenticated;
grant select, insert on public.payments to authenticated;
grant select on public.lessons to authenticated;
grant select on public.profiles to authenticated;
grant all on public.subscriptions, public.payments, public.lessons, public.admins, public.profiles to service_role;

alter table public.profiles add column if not exists email text;

-- Classes qui existent vraiment (niveau|section). Toute autre combinaison est refusée.
create or replace function public.valid_class(p_level text, p_section text)
returns boolean language sql immutable as $$
  select coalesce((p_level || '|' || p_section) in ('2|sci', '2|info', '3|sci', '3|info', '4|sci', '4|info', '4|eco'), false);
$$;
alter table public.profiles drop constraint if exists profiles_class_valid;
alter table public.profiles add constraint profiles_class_valid
  check ((level is null and section is null) or public.valid_class(level, section)) not valid;

-- La fiche est créée automatiquement à l'inscription, à partir des champs du formulaire.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  insert into public.profiles (user_id, email, first_name, last_name, phone, level, section, trial_eligible)
  values (
    new.id,
    new.email,
    left(m->>'first_name', 60),
    left(m->>'last_name', 60),
    left(m->>'phone', 20),
    case when public.valid_class(m->>'level', m->>'section') then m->>'level' end,
    case when public.valid_class(m->>'level', m->>'section') then m->>'section' end,
    -- un seul essai par numéro de téléphone, et seulement si la classe est choisie
    public.valid_class(m->>'level', m->>'section')
      and coalesce(m->>'phone', '') ~ '^[2-579][0-9]{7}$'
      and not exists (select 1 from public.profiles o where o.phone = left(m->>'phone', 20))
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Comptes créés avant l'ajout des fiches : une fiche vide pour chacun
insert into public.profiles (user_id, email) select id, email from auth.users on conflict (user_id) do nothing;
update public.profiles p set email = u.email from auth.users u where u.id = p.user_id and p.email is null;

-- 3. Sécurité par ligne (RLS) ---------------------------------------------
alter table public.subscriptions enable row level security;
alter table public.payments      enable row level security;
alter table public.lessons       enable row level security;
alter table public.admins        enable row level security;
alter table public.profiles      enable row level security;

drop policy if exists subs_select_own on public.subscriptions;
create policy subs_select_own on public.subscriptions
  for select to authenticated using (user_id = auth.uid() or public.is_admin());

drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
  for select to authenticated using (user_id = auth.uid() or public.is_admin());

drop policy if exists payments_select_own on public.payments;
create policy payments_select_own on public.payments
  for select to authenticated using (user_id = auth.uid() or public.is_admin());

-- L'élève peut déposer un reçu, au prix exact, avec un fichier rangé dans son propre dossier.
drop policy if exists payments_insert_own on public.payments;
create policy payments_insert_own on public.payments
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and status = 'pending'
    and receipt_path like auth.uid()::text || '/%'
    and amount_millimes = case plan when 'monthly' then 30000 else 130000 end
  );

drop policy if exists lessons_subscribers on public.lessons;
create policy lessons_subscribers on public.lessons
  for select to authenticated
  using (
    public.is_admin()
    or (
      public.has_access()
      and exists (
        select 1 from public.profiles p
        where p.user_id = auth.uid() and p.level is not null and p.section is not null
          and (p.level || '|' || p.section) = any (lessons.classes)
      )
    )
  );

-- 4. Stockage des reçus (privé) -------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('receipts', 'receipts', false, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do update set public = false, file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

drop policy if exists receipts_insert_own on storage.objects;
create policy receipts_insert_own on storage.objects
  for insert to authenticated
  with check (bucket_id = 'receipts' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists receipts_select on storage.objects;
create policy receipts_select on storage.objects
  for select to authenticated
  using (bucket_id = 'receipts' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

drop policy if exists receipts_delete_own on storage.objects;
create policy receipts_delete_own on storage.objects
  for delete to authenticated
  using (bucket_id = 'receipts' and (storage.foldername(name))[1] = auth.uid()::text
         and not exists (select 1 from public.payments p where p.receipt_path = name));

-- 5. Rappel de renouvellement (résiliation du mensuel) ----------------------
create or replace function public.set_reminder(enabled boolean)
returns void language sql security definer set search_path = public as $$
  update public.subscriptions
     set renew_reminder = enabled, updated_at = now()
   where user_id = auth.uid();
$$;
revoke all on function public.set_reminder(boolean) from public, anon;
grant execute on function public.set_reminder(boolean) to authenticated;

-- 6. Validation d'un reçu par un administrateur ------------------------------
create or replace function public.approve_payment(p_id uuid)
returns timestamptz language plpgsql security definer set search_path = public as $$
declare
  pay  public.payments%rowtype;
  base timestamptz;
  ends timestamptz;
begin
  if not public.is_admin() then
    raise exception 'accès refusé';
  end if;
  select * into pay from public.payments where id = p_id for update;
  if not found then
    raise exception 'paiement introuvable';
  end if;
  if pay.status = 'paid' then
    select active_until into ends from public.subscriptions where user_id = pay.user_id;
    return ends;
  end if;
  select greatest(now(), coalesce((select active_until from public.subscriptions where user_id = pay.user_id), now()))
    into base;
  ends := base + case pay.plan when 'monthly' then interval '30 days' else interval '365 days' end;
  insert into public.subscriptions (user_id, plan, active_until, renew_reminder)
  values (pay.user_id, pay.plan, ends, pay.plan = 'monthly')
  on conflict (user_id) do update
    set plan = excluded.plan,
        active_until = excluded.active_until,
        renew_reminder = excluded.renew_reminder,
        updated_at = now();
  update public.payments set status = 'paid', paid_at = now(), reviewed_at = now(), admin_note = null where id = pay.id;
  return ends;
end;
$$;
revoke all on function public.approve_payment(uuid) from public, anon;
grant execute on function public.approve_payment(uuid) to authenticated;

create or replace function public.reject_payment(p_id uuid, p_note text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then
    raise exception 'accès refusé';
  end if;
  update public.payments
     set status = 'rejected', admin_note = left(coalesce(p_note, ''), 300), reviewed_at = now()
   where id = p_id and status = 'pending';
end;
$$;
revoke all on function public.reject_payment(uuid, text) from public, anon;
grant execute on function public.reject_payment(uuid, text) to authenticated;

-- 7. Fiche de l'élève : choix de la classe -----------------------------------
-- L'élève choisit sa classe une seule fois (à l'inscription, ou ici pour les comptes créés avant les fiches).
-- Ensuite seul un administrateur peut la changer.
create or replace function public.complete_profile(p_first text, p_last text, p_phone text, p_level text, p_section text)
returns void language plpgsql security definer set search_path = public as $$
declare cur public.profiles%rowtype;
begin
  if auth.uid() is null then raise exception 'connexion requise'; end if;
  if coalesce(trim(p_first), '') = '' or coalesce(trim(p_last), '') = '' or p_phone !~ '^[2-579][0-9]{7}$'
     or not public.valid_class(p_level, p_section) then
    raise exception 'informations invalides';
  end if;
  select * into cur from public.profiles where user_id = auth.uid() for update;
  if not found then
    insert into public.profiles (user_id, email, first_name, last_name, phone, level, section)
    values (auth.uid(), (select email from auth.users where id = auth.uid()), left(trim(p_first), 60), left(trim(p_last), 60), p_phone, p_level, p_section);
  elsif cur.level is not null then
    raise exception 'classe déjà choisie : contacte l''administrateur pour la changer';
  else
    update public.profiles
       set first_name = left(trim(p_first), 60), last_name = left(trim(p_last), 60), phone = p_phone, level = p_level, section = p_section
     where user_id = auth.uid();
  end if;
end;
$$;
revoke all on function public.complete_profile(text, text, text, text, text) from public, anon;
grant execute on function public.complete_profile(text, text, text, text, text) to authenticated;

create or replace function public.admin_set_class(p_user uuid, p_level text, p_section text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'accès refusé'; end if;
  if not public.valid_class(p_level, p_section) then raise exception 'classe invalide'; end if;
  update public.profiles set level = p_level, section = p_section where user_id = p_user;
end;
$$;
revoke all on function public.admin_set_class(uuid, text, text) from public, anon;
grant execute on function public.admin_set_class(uuid, text, text) to authenticated;

-- 8. Référence de virement visible par l'élève ------------------------------
create or replace function public.my_payment_ref()
returns text language sql security definer set search_path = public as $$ select public.payment_ref(auth.uid()) $$;
revoke all on function public.my_payment_ref() from public, anon;
grant execute on function public.my_payment_ref() to authenticated;

-- 9. Une seule session active par élève -------------------------------------
-- Chaque connexion « prend la place » de la précédente : l'ancien appareil est déconnecté à sa prochaine vérification.
create table if not exists public.active_sessions (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  token      text not null,
  updated_at timestamptz not null default now()
);
alter table public.active_sessions enable row level security;
revoke all on public.active_sessions from anon, authenticated;
grant all on public.active_sessions to service_role;

create or replace function public.claim_session(p_token text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'non connecté'; end if;
  if p_token is null or length(p_token) < 16 or length(p_token) > 80 then raise exception 'jeton invalide'; end if;
  insert into public.active_sessions (user_id, token) values (auth.uid(), p_token)
  on conflict (user_id) do update set token = excluded.token, updated_at = now();
end;
$$;
revoke all on function public.claim_session(text) from public, anon;
grant execute on function public.claim_session(text) to authenticated;

-- 'ok' : cet appareil est le bon ; 'other' : un autre appareil s'est connecté depuis ; 'none' : aucune session enregistrée
create or replace function public.session_status(p_token text)
returns text language sql security definer set search_path = public as $$
  select coalesce((select case when token = p_token then 'ok' else 'other' end from public.active_sessions where user_id = auth.uid()), 'none')
$$;
revoke all on function public.session_status(text) from public, anon;
grant execute on function public.session_status(text) to authenticated;

-- 10. Essai gratuit de 3 jours -----------------------------------------------
-- L'essai démarre à la première visite connectée (donc après confirmation de l'e-mail) et dure 3 jours.
create or replace function public.trial_info()
returns jsonb language plpgsql security definer set search_path = public as $$
declare p public.profiles%rowtype;
begin
  select * into p from public.profiles where user_id = auth.uid();
  if not found or not p.trial_eligible or p.level is null or p.section is null then
    return jsonb_build_object('eligible', false);
  end if;
  if p.trial_ends_at is null then
    update public.profiles set trial_ends_at = now() + interval '3 days' where user_id = auth.uid() returning trial_ends_at into p.trial_ends_at;
  end if;
  return jsonb_build_object('eligible', true, 'lesson', public.trial_lesson(p.level, p.section), 'ends_at', p.trial_ends_at);
end;
$$;
revoke all on function public.trial_info() from public, anon;
grant execute on function public.trial_info() to authenticated;

-- Réglages privés (illisibles depuis l'API) : adresse de la fonction d'e-mail et secret du webhook.
create table if not exists public.app_settings (key text primary key, value text not null);
alter table public.app_settings enable row level security;
revoke all on public.app_settings from anon, authenticated;
grant all on public.app_settings to service_role;

-- Envoie (une seule fois) l'e-mail de fin d'essai aux élèves non abonnés. Appelée toutes les 15 minutes par pg_cron.
create or replace function public.notify_trial_end()
returns integer language plpgsql security definer set search_path = public as $$
declare
  r record; n integer := 0;
  u text := (select value from public.app_settings where key = 'notify_url');
  k text := (select value from public.app_settings where key = 'webhook_secret');
begin
  for r in
    select p.user_id, p.email, p.first_name, p.level, p.section,
           exists (select 1 from public.subscriptions s where s.user_id = p.user_id and s.active_until > now()) as subscribed
      from public.profiles p
     where p.trial_eligible and p.trial_ends_at < now() and not p.trial_end_notified and p.email is not null
  loop
    if not r.subscribed then
      if u is null or k is null then return n; end if;   -- réglages absents : on réessaiera plus tard
      perform net.http_post(
        url := u,
        headers := jsonb_build_object('Content-Type', 'application/json', 'x-webhook-secret', k),
        body := jsonb_build_object('type', 'TRIAL_END', 'table', 'trial',
                  'record', jsonb_build_object('user_id', r.user_id, 'email', r.email, 'first_name', r.first_name, 'lesson', public.trial_lesson(r.level, r.section))));
      n := n + 1;
    end if;
    update public.profiles set trial_end_notified = true where user_id = r.user_id;
  end loop;
  return n;
end;
$$;
revoke all on function public.notify_trial_end() from public, anon, authenticated;

-- Planification toutes les 15 minutes (nécessite l'extension pg_cron : Database > Extensions > pg_cron)
do $$
begin
  create extension if not exists pg_cron;
  perform cron.schedule('fahhemni-trial-end', '*/15 * * * *', 'select public.notify_trial_end()');
exception when others then
  raise notice 'pg_cron indisponible (%): active-le dans Database > Extensions, puis relance ce fichier.', sqlerrm;
end $$;

-- Pendant l'essai, le chapitre offert se lit par cette fonction (et non directement dans la table) :
-- la fiche de révision est retirée du contenu renvoyé, elle reste réservée aux abonnés.
create or replace function public.trial_lesson_content(p_id text)
returns jsonb language sql stable security definer set search_path = public as $$
  select l.content - 'fiche'
    from public.lessons l
    join public.profiles p on p.user_id = auth.uid()
   where l.id = p_id
     and p.trial_eligible and p.trial_ends_at > now()
     and l.id = public.trial_lesson(p.level, p.section)
$$;
revoke all on function public.trial_lesson_content(text) from public, anon;
grant execute on function public.trial_lesson_content(text) to authenticated;

-- 11. Réveil de la base -------------------------------------------------------
-- Fonction publique qui ne renvoie rien de sensible : elle sert au réveil automatique (GitHub Actions)
-- pour que le projet gratuit ne se mette pas en pause faute d'activité.
create or replace function public.ping()
returns text language sql stable as $$ select 'ok'::text $$;
grant execute on function public.ping() to anon, authenticated;

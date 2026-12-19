-- Schéma Supabase de Fahhemni. À exécuter une fois dans Supabase > SQL Editor, puis exécuter seed_lessons.sql.

-- 1. Tables ---------------------------------------------------------------
create extension if not exists pgcrypto;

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
  provider_ref    text unique,
  status          text not null default 'pending' check (status in ('pending', 'paid', 'failed')),
  created_at      timestamptz not null default now(),
  paid_at         timestamptz
);

create table if not exists public.lessons (
  id      text primary key,
  content jsonb not null
);

-- 2. Sécurité par ligne (RLS) ---------------------------------------------
alter table public.subscriptions enable row level security;
alter table public.payments      enable row level security;
alter table public.lessons       enable row level security;

-- Un élève lit uniquement son abonnement et ses paiements. Personne ne peut écrire depuis le navigateur.
drop policy if exists subs_select_own on public.subscriptions;
create policy subs_select_own on public.subscriptions
  for select to authenticated using (user_id = auth.uid());

drop policy if exists payments_select_own on public.payments;
create policy payments_select_own on public.payments
  for select to authenticated using (user_id = auth.uid());

-- 3. Accès au contenu : seulement avec un abonnement actif ------------------
create or replace function public.has_access()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.subscriptions s
    where s.user_id = auth.uid() and s.active_until > now()
  );
$$;
revoke all on function public.has_access() from public, anon;
grant execute on function public.has_access() to authenticated;

drop policy if exists lessons_subscribers on public.lessons;
create policy lessons_subscribers on public.lessons
  for select to authenticated using (public.has_access());

-- 4. Rappel de renouvellement (résiliation du mensuel) ----------------------
create or replace function public.set_reminder(enabled boolean)
returns void language sql security definer set search_path = public as $$
  update public.subscriptions
     set renew_reminder = enabled, updated_at = now()
   where user_id = auth.uid();
$$;
revoke all on function public.set_reminder(boolean) from public, anon;
grant execute on function public.set_reminder(boolean) to authenticated;

-- 5. Activation après paiement (appelée uniquement par la fonction serveur) -
create or replace function public.activate_payment(p_ref text, p_amount integer)
returns timestamptz language plpgsql security definer set search_path = public as $$
declare
  pay  public.payments%rowtype;
  base timestamptz;
  ends timestamptz;
begin
  select * into pay from public.payments where provider_ref = p_ref for update;
  if not found then
    raise exception 'paiement inconnu';
  end if;
  if pay.status = 'paid' then
    select active_until into ends from public.subscriptions where user_id = pay.user_id;
    return ends;
  end if;
  if p_amount is distinct from pay.amount_millimes then
    raise exception 'montant incorrect';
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
  update public.payments set status = 'paid', paid_at = now() where id = pay.id;
  return ends;
end;
$$;
revoke all on function public.activate_payment(text, integer) from public, anon, authenticated;
grant execute on function public.activate_payment(text, integer) to service_role;

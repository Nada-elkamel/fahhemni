-- À exécuter UNE fois si tu avais déjà lancé une version précédente de schema.sql (avec Konnect).
do $$ begin
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='payments' and column_name='konnect_ref') then
    alter table public.payments rename column konnect_ref to provider_ref;
  end if;
end $$;
drop function if exists public.activate_payment(text);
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

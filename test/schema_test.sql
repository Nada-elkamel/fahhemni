-- Teste les règles de sécurité de schema.sql. Lancer après supabase_stub.sql et schema.sql :
--   psql -v ON_ERROR_STOP=1 -f test/supabase_stub.sql -f supabase/schema.sql -f test/schema_test.sql
\set ON_ERROR_STOP 1
create function pg_temp.expect_error(q text, label text) returns void language plpgsql as $$
begin
  begin execute q; raise exception 'ATTENDU UNE ERREUR : %', label;
  exception when others then
    if sqlerrm like 'ATTENDU UNE ERREUR%' then raise; end if;
    raise notice 'ok (refusé) : %', label;
  end;
end $$;
create function pg_temp.expect_eq(a text, b text, label text) returns void language plpgsql as $$
begin if a is distinct from b then raise exception 'ECHEC % : % <> %', label, a, b; end if; raise notice 'ok : %', label; end $$;

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'eleve@test.tn'),
  ('00000000-0000-0000-0000-00000000000b', 'autre@test.tn'),
  ('00000000-0000-0000-0000-0000000000ad', 'admin@test.tn');
insert into public.admins values ('00000000-0000-0000-0000-0000000000ad');
insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-0000-0000-0000000000c1', 'nouveau@test.tn', '{"first_name":"Sami","last_name":"Ben Ali","phone":"22123456","level":"3","section":"info"}'),
  ('00000000-0000-0000-0000-0000000000c2', 'bizarre@test.tn', '{"first_name":"X","level":"9","section":"hack"}'),
  ('00000000-0000-0000-0000-0000000000c3', 'impossible@test.tn', '{"first_name":"Y","level":"2","section":"eco"}');
select pg_temp.expect_eq((select first_name || ' ' || last_name || ' ' || phone || ' ' || level || ' ' || section from public.profiles where user_id = '00000000-0000-0000-0000-0000000000c1'), 'Sami Ben Ali 22123456 3 info', 'fiche créée à l''inscription');
select pg_temp.expect_eq((select coalesce(level, 'null') || coalesce(section, 'null') from public.profiles where user_id = '00000000-0000-0000-0000-0000000000c2'), 'nullnull', 'classe invalide ignorée, l''inscription n''échoue pas');
select pg_temp.expect_eq((select coalesce(level, 'null') || coalesce(section, 'null') from public.profiles where user_id = '00000000-0000-0000-0000-0000000000c3'), 'nullnull', 'classe qui n''existe pas (2ème année économie) ignorée');
select pg_temp.expect_error($$update public.profiles set level = '2', section = 'eco' where user_id = '00000000-0000-0000-0000-0000000000c1'$$, 'la base refuse une classe impossible');
insert into public.lessons (id, content, classes) values ('l1', '{"x":1}', '{"3|info"}'), ('l2', '{"x":2}', '{"4|eco"}');
grant execute on function pg_temp.expect_error(text,text), pg_temp.expect_eq(text,text,text) to public;

-- ===== élève A =====
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect_eq((select count(*)::text from public.lessons), '0', 'sans abonnement : aucun cours visible');
select pg_temp.expect_error($$insert into public.payments (user_id, plan, amount_millimes, receipt_path) values ('00000000-0000-0000-0000-00000000000a','annual',1000,'00000000-0000-0000-0000-00000000000a/r.png')$$, 'mauvais montant');
select pg_temp.expect_error($$insert into public.payments (user_id, plan, amount_millimes, receipt_path) values ('00000000-0000-0000-0000-00000000000a','annual',130000,'00000000-0000-0000-0000-00000000000b/r.png')$$, 'reçu dans le dossier d''un autre');
select pg_temp.expect_error($$insert into public.payments (user_id, plan, amount_millimes, receipt_path) values ('00000000-0000-0000-0000-00000000000b','annual',130000,'00000000-0000-0000-0000-00000000000b/r.png')$$, 'paiement au nom d''un autre');
select pg_temp.expect_error($$insert into public.payments (user_id, plan, amount_millimes, receipt_path, status) values ('00000000-0000-0000-0000-00000000000a','annual',130000,'00000000-0000-0000-0000-00000000000a/r.png','paid')$$, 'se déclarer payé');
insert into public.payments (plan, amount_millimes, receipt_path) values ('monthly',30000,'00000000-0000-0000-0000-00000000000a/r.png');
select pg_temp.expect_eq((select user_id::text from public.payments), '00000000-0000-0000-0000-00000000000a', 'user_id rempli automatiquement avec le compte connecté');
select pg_temp.expect_eq((select email from public.payments), 'eleve@test.tn', 'e-mail copié depuis le compte');
select pg_temp.expect_error($$insert into public.payments (user_id, plan, amount_millimes, receipt_path) values ('00000000-0000-0000-0000-00000000000a','monthly',30000,'00000000-0000-0000-0000-00000000000a/r2.png')$$, 'deux reçus en attente');
select pg_temp.expect_error($$update public.payments set status = 'paid'$$, 'l''élève ne peut pas modifier son paiement');
select pg_temp.expect_eq((select status from public.payments), 'pending', 'le paiement reste en attente');
select pg_temp.expect_error($$select public.approve_payment((select id from public.payments))$$, 'un élève ne peut pas valider');
select pg_temp.expect_error($$insert into public.subscriptions values ('00000000-0000-0000-0000-00000000000a','annual', now() + interval '1 year', true)$$, 'un élève ne peut pas s''abonner lui-même');
-- stockage
insert into storage.objects (bucket_id, name) values ('receipts', '00000000-0000-0000-0000-00000000000a/r.png');
select pg_temp.expect_error($$insert into storage.objects (bucket_id, name) values ('receipts', '00000000-0000-0000-0000-00000000000b/x.png')$$, 'dépôt dans le dossier d''un autre');
select pg_temp.expect_eq((select count(*)::text from storage.objects), '1', 'l''élève voit seulement ses fichiers');
reset role;

-- ===== profils =====
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect_eq((select count(*)::text from public.profiles), '1', 'l''élève voit seulement sa fiche');
select pg_temp.expect_error($$update public.profiles set level = '4'$$, 'l''élève ne modifie pas sa fiche');
reset role;
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000ad';
select pg_temp.expect_eq((select count(*)::text from public.profiles), '6', 'l''admin voit toutes les fiches');
reset role;

-- ===== élève B =====
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
select pg_temp.expect_eq((select count(*)::text from public.payments), '0', 'B ne voit pas les paiements de A');
select pg_temp.expect_eq((select count(*)::text from storage.objects), '0', 'B ne voit pas les reçus de A');
reset role;

-- ===== administrateur =====
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000ad';
select pg_temp.expect_eq((select count(*)::text from public.payments), '1', 'l''admin voit les paiements');
select pg_temp.expect_eq((select count(*)::text from storage.objects), '1', 'l''admin voit les reçus');
select public.approve_payment((select id from public.payments));
select public.approve_payment((select id from public.payments));
select pg_temp.expect_eq((select status from public.payments), 'paid', 'paiement validé');
reset role;
select pg_temp.expect_eq((select round(extract(epoch from (active_until - now())) / 86400)::text from public.subscriptions), '30', 'mensuel = 30 jours (validé deux fois : une seule activation)');

-- ===== A est abonné =====
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect_eq((select count(*)::text from public.lessons), '0', 'abonné sans classe choisie : aucun cours');
select pg_temp.expect_error($$select public.complete_profile('', 'X', '22123456', '3', 'info')$$, 'profil incomplet refusé');
select pg_temp.expect_error($$select public.complete_profile('Sami', 'Ben Ali', '123', '3', 'info')$$, 'téléphone invalide refusé');
select public.complete_profile('Sami', 'Ben Ali', '22123456', '3', 'info');
select pg_temp.expect_eq((select string_agg(id, ',' order by id) from public.lessons), 'l1', 'abonné de 3ème info : seulement les cours de sa classe');
select pg_temp.expect_error($$select public.complete_profile('Sami', 'Ben Ali', '22123456', '4', 'eco')$$, 'l''élève ne change pas de classe lui-même');
select pg_temp.expect_error($$select public.admin_set_class('00000000-0000-0000-0000-00000000000a', '4', 'eco')$$, 'un élève ne peut pas utiliser admin_set_class');
select pg_temp.expect_eq((select count(*)::text from public.subscriptions), '1', 'l''élève voit son propre abonnement');
select public.set_reminder(false);
select pg_temp.expect_eq((select renew_reminder::text from public.subscriptions), 'false', 'résiliation du rappel');
insert into public.payments (user_id, plan, amount_millimes, receipt_path) values ('00000000-0000-0000-0000-00000000000a','annual',130000,'00000000-0000-0000-0000-00000000000a/r3.png');
reset role;

-- ===== l'admin voit tout et peut changer la classe =====
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000ad';
select pg_temp.expect_eq((select count(*)::text from public.subscriptions), '1', 'l''admin voit les abonnements');
select pg_temp.expect_eq((select count(*)::text from public.lessons), '2', 'l''admin voit tous les cours');
select public.admin_set_class('00000000-0000-0000-0000-00000000000a', '4', 'eco');
reset role;
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect_eq((select string_agg(id, ',') from public.lessons), 'l2', 'après changement de classe : cours de la nouvelle classe');
reset role;
reset role;

-- ===== prolongation puis refus =====
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000ad';
select public.approve_payment((select id from public.payments where status = 'pending'));
reset role;
select pg_temp.expect_eq((select round(extract(epoch from (active_until - now())) / 86400)::text from public.subscriptions), '395', 'l''annuel prolonge après le mensuel (30 + 365)');
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
insert into public.payments (user_id, plan, amount_millimes, receipt_path) values ('00000000-0000-0000-0000-00000000000a','monthly',30000,'00000000-0000-0000-0000-00000000000a/r4.png');
reset role;
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000ad';
select public.reject_payment((select id from public.payments where status = 'pending'), 'Reçu illisible');
reset role;
select pg_temp.expect_eq((select status || ':' || admin_note from public.payments where receipt_path like '%r4.png'), 'rejected:Reçu illisible', 'refus avec motif');
set role anon;
select pg_temp.expect_error($$select * from public.lessons$$, 'un visiteur anonyme n''accède à rien');
reset role;
-- ===== référence de virement =====
select pg_temp.expect_eq((select count(*)::text from public.payments where reference is null), '0', 'chaque paiement a une référence');
select pg_temp.expect_eq((select reference from public.payments where receipt_path like '%r4.png'), public.payment_ref('00000000-0000-0000-0000-00000000000a'), 'la référence dépend de l''élève');
select pg_temp.expect_eq((select (public.payment_ref('00000000-0000-0000-0000-00000000000a') ~ '^FH-[0-9A-F]{5}$')::text), 'true', 'format FH-XXXXX');
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect_eq((select public.my_payment_ref()), public.payment_ref('00000000-0000-0000-0000-00000000000a'), 'my_payment_ref donne la référence de l''élève connecté');
reset role;
set role anon;
select pg_temp.expect_error($$select public.my_payment_ref()$$, 'un visiteur ne peut pas lire une référence');
reset role;

-- ===== une seule session active =====
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect_eq((select public.session_status('aaaaaaaaaaaaaaaaaaaa')), 'none', 'aucune session enregistrée');
select public.claim_session('aaaaaaaaaaaaaaaaaaaa');
select pg_temp.expect_eq((select public.session_status('aaaaaaaaaaaaaaaaaaaa')), 'ok', 'appareil A : session valide');
select public.claim_session('bbbbbbbbbbbbbbbbbbbb');
select pg_temp.expect_eq((select public.session_status('aaaaaaaaaaaaaaaaaaaa')), 'other', 'appareil A : remplacé par B');
select pg_temp.expect_eq((select public.session_status('bbbbbbbbbbbbbbbbbbbb')), 'ok', 'appareil B : session valide');
select pg_temp.expect_error($$select public.claim_session('court')$$, 'jeton trop court refusé');
select pg_temp.expect_error($$select * from public.active_sessions$$, 'la table des sessions est illisible côté API');
reset role;
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
select pg_temp.expect_eq((select public.session_status('bbbbbbbbbbbbbbbbbbbb')), 'none', 'la session d''un élève n''affecte pas un autre');
reset role;
-- ===== essai gratuit de 3 jours =====
insert into public.lessons (id, content, classes) values ('info-arith', '{"blocks":[],"fiche":{"points":["secret"]}}', '{"3|info"}'), ('info-tableaux', '{"blocks":[],"fiche":{}}', '{"3|info"}') on conflict (id) do nothing;
insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-0000-0000-0000000000c4', 'meme-tel@test.tn', '{"first_name":"Z","last_name":"Z","phone":"22123456","level":"3","section":"info"}'),
  ('00000000-0000-0000-0000-0000000000c5', 'mauvais-tel@test.tn', '{"first_name":"Z","last_name":"Z","phone":"123","level":"3","section":"info"}');
select pg_temp.expect_eq((select trial_eligible::text from public.profiles where user_id = '00000000-0000-0000-0000-0000000000c1'), 'true', 'nouvel élève : essai autorisé');
select pg_temp.expect_eq((select trial_eligible::text from public.profiles where user_id = '00000000-0000-0000-0000-0000000000c4'), 'false', 'même téléphone : pas de second essai');
select pg_temp.expect_eq((select trial_eligible::text from public.profiles where user_id = '00000000-0000-0000-0000-0000000000c5'), 'false', 'téléphone invalide : pas d''essai');
select pg_temp.expect_eq((select trial_eligible::text from public.profiles where user_id = '00000000-0000-0000-0000-0000000000c3'), 'false', 'classe invalide : pas d''essai');
select pg_temp.expect_eq((select trial_eligible::text from public.profiles where user_id = '00000000-0000-0000-0000-00000000000a'), 'false', 'ancien compte : pas d''essai');
select pg_temp.expect_eq(public.trial_lesson('3','info') || ',' || public.trial_lesson('3','sci') || ',' || public.trial_lesson('2','sci') || ',' || public.trial_lesson('4','eco') || ',' || public.trial_lesson('4','info'), 'info-arith,info-tableaux,info-operations,info-access-1,info-tri-bulles', 'chapitre offert par classe');
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000c1';
select pg_temp.expect_eq((select count(*)::text from public.lessons), '0', 'avant le démarrage de l''essai : aucun cours');
select pg_temp.expect_eq((select public.trial_info()->>'lesson'), 'info-arith', 'trial_info : chapitre offert');
select pg_temp.expect_eq((select count(*)::text from public.lessons), '0', 'essai : la table des cours reste fermée (accès par la fonction)');
select pg_temp.expect_eq((select (public.trial_lesson_content('info-arith') is not null)::text), 'true', 'essai : le chapitre offert est lisible');
select pg_temp.expect_eq((select (public.trial_lesson_content('info-arith') ? 'fiche')::text), 'false', 'essai : la fiche de révision est retirée');
select pg_temp.expect_eq((select (public.trial_lesson_content('info-arith') ? 'blocks')::text), 'true', 'essai : cours et exercices présents');
select pg_temp.expect_eq((select (public.trial_lesson_content('info-tableaux') is null)::text), 'true', 'essai : les autres chapitres restent fermés');
select pg_temp.expect_error($$update public.profiles set trial_ends_at = now() + interval '99 days'$$, 'l''élève ne peut pas prolonger son essai');
reset role;
select pg_temp.expect_eq((select round(extract(epoch from (trial_ends_at - now())) / 86400)::text from public.profiles where user_id = '00000000-0000-0000-0000-0000000000c1'), '3', 'l''essai dure 3 jours');
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect_eq((select public.trial_info()->>'eligible'), 'false', 'ancien compte : trial_info non éligible');
reset role;
-- fin de l'essai
update public.profiles set trial_ends_at = now() - interval '1 hour' where user_id = '00000000-0000-0000-0000-0000000000c1';
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000c1';
select pg_temp.expect_eq((select count(*)::text from public.lessons), '0', 'essai terminé : plus aucun cours');
select pg_temp.expect_eq((select (public.trial_lesson_content('info-arith') is null)::text), 'true', 'essai terminé : le chapitre offert est fermé');
reset role;
-- e-mail de fin d'essai : une seule fois, jamais à un abonné
select pg_temp.expect_eq((select public.notify_trial_end()::text), '0', 'sans réglages : rien n''est envoyé');
select pg_temp.expect_eq((select trial_end_notified::text from public.profiles where user_id = '00000000-0000-0000-0000-0000000000c1'), 'false', 'sans réglages : l''élève sera relancé plus tard');
insert into public.app_settings values ('notify_url', 'https://fn.test/'), ('webhook_secret', 's3cret') on conflict (key) do update set value = excluded.value;
select pg_temp.expect_eq((select public.notify_trial_end()::text), '1', 'un e-mail de fin d''essai envoyé');
select pg_temp.expect_eq((select public.notify_trial_end()::text), '0', 'pas de second e-mail');
select pg_temp.expect_eq((select body->'record'->>'email' || ',' || (body->>'type') || ',' || (headers->>'x-webhook-secret') from net.calls), 'nouveau@test.tn,TRIAL_END,s3cret', 'contenu de l''appel');
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000c1';
select pg_temp.expect_error($$select * from public.app_settings$$, 'réglages illisibles depuis l''API');
select pg_temp.expect_error($$select public.notify_trial_end()$$, 'notify_trial_end non appelable par un élève');
reset role;
-- un élève déjà abonné ne reçoit pas l'e-mail
insert into auth.users (id, email, raw_user_meta_data) values ('00000000-0000-0000-0000-0000000000c6', 'abonne@test.tn', '{"first_name":"A","last_name":"A","phone":"55111999","level":"3","section":"info"}');
update public.profiles set trial_ends_at = now() - interval '1 hour' where user_id = '00000000-0000-0000-0000-0000000000c6';
insert into public.subscriptions (user_id, plan, active_until) values ('00000000-0000-0000-0000-0000000000c6', 'annual', now() + interval '300 days');
select pg_temp.expect_eq((select public.notify_trial_end()::text), '0', 'abonné : pas d''e-mail de fin d''essai');
-- ===== réveil de la base =====
set role anon;
select pg_temp.expect_eq((select public.ping()), 'ok', 'ping : appelable par un visiteur anonyme');
reset role;
\echo TOUS LES TESTS SQL PASSENT

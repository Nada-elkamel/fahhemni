# Fahhemni (فهّمني)

Plateforme de cours d'informatique pour lycéens tunisiens (2ème année au Bac), avec explications en darija, exercices corrigés, fiches de révision et simulateurs pas à pas. Abonnement : 30 DT pour 30 jours ou 130 DT pour 365 jours, payé par virement bancaire.

## Comment ça marche

1. L'élève crée un compte en donnant son prénom, son nom, son numéro de téléphone, sa classe (année et section) et son e-mail, puis choisit son offre et voit ton RIB.
2. Il fait le virement, puis envoie la photo ou la capture d'écran du reçu sur le site.
3. Tu ouvres `/admin.html` et tu te connectes avec le compte administrateur (connexion indépendante de celle des élèves). Tu vois le prénom, le nom, le téléphone, la classe, l'e-mail et le reçu de chaque élève, et tu cliques sur **Valider** ou **Refuser** (avec un motif).
4. À la validation, son accès s'ouvre pour 30 ou 365 jours. Si son abonnement est encore actif, la durée s'ajoute à la fin.

L'élève ne voit que les cours de **sa classe** (année et section), y compris côté serveur. Seul l'administrateur peut changer la classe d'un élève (onglet « Élèves » de `/admin.html`).

Aucune clé secrète et aucune fonction serveur : le site est entièrement statique, et Supabase fait le reste.

| Rôle | Service | Où dans le dépôt |
|---|---|---|
| Site | Cloudflare Pages (ou GitHub Pages) | `public/` |
| Comptes, base de données, reçus, protection du contenu | Supabase | `supabase/schema.sql`, toutes les parties `supabase/seed_part_*.sql` |

Le contenu des cours n'est **pas** dans le site public : il est dans la table `lessons` de Supabase. Une règle de sécurité (RLS) ne le renvoie qu'aux élèves dont l'abonnement est actif. Un élève ne peut ni se déclarer payé, ni voir les reçus ou les fiches des autres.

## Mise en ligne

### 1. Supabase
1. SQL Editor : exécute `supabase/schema.sql`, puis toutes les parties `supabase/seed_part_*.sql`. Le premier peut être relancé sans danger. **Réexécute les deux à chaque mise à jour du dépôt** : le second associe chaque cours à ses classes.
2. Authentication > URL Configuration : mets l'adresse de ton site dans « Site URL » et ajoute `https://TON-SITE/app.html` dans « Redirect URLs ».
3. Crée ton compte sur le site, puis donne-toi le rôle administrateur en exécutant dans le SQL Editor (avec ton e-mail) :
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'ton@email.tn';
   ```
4. L'administration (`/admin.html`) a sa propre connexion : e-mail et mot de passe du compte administrateur. Elle gère plusieurs élèves à la fois (liste, recherche, validation de chaque reçu, rafraîchissement automatique toutes les 30 secondes).
5. Vérifie dans Storage qu'un bucket **receipts** existe et qu'il est **privé**.

### 2. Tes coordonnées bancaires
Ouvre `public/js/config.js` et remplace `holder`, `rib` et `bank` par les tiens. Ils s'affichent à l'élève dans la fenêtre d'abonnement.

### 3. Cloudflare Pages
1. Cloudflare > Workers & Pages > Create > Pages > Connect to Git : choisis ce dépôt.
2. Framework preset : None. Build command : vide. Build output directory : `public`.
3. Aucune variable d'environnement n'est nécessaire.

### 4. Tester
Crée un compte élève, envoie un faux reçu, valide-le depuis `/admin.html` avec ton compte administrateur, puis vérifie que le cours s'ouvre chez l'élève et que « Résilier » fonctionne sur un mensuel.


## Prévenir l'administrateur par e-mail à chaque reçu

Une petite fonction Supabase (`supabase/functions/notify-admin/index.ts`) envoie un e-mail à l'administrateur dès qu'un élève dépose un reçu (et un e-mail à l'élève quand l'admin valide ou refuse son reçu), avec son nom, son téléphone, sa classe, l'offre et un lien vers `/admin.html`. Mise en place pas à pas : voir la réponse de l'assistant, ou les étapes suivantes.

1. Supabase > Edge Functions > Deploy a new function > Via Editor : nom `notify-admin`, colle le contenu du fichier, Deploy.
2. Edge Functions > Secrets : `ADMIN_EMAIL` (l'adresse qui reçoit), `SMTP_USER` (le Gmail d'envoi), `SMTP_PASS` (son mot de passe d'application), `WEBHOOK_SECRET` (une longue phrase secrète au choix), `SITE_URL` (facultatif).
3. Database > Webhooks > Create a new hook : table `payments`, événements `Insert` **et** `Update` (l'Update envoie l'e-mail à l'élève quand son reçu est validé ou refusé), type « Supabase Edge Functions », fonction `notify-admin`, méthode POST, et un en-tête HTTP `x-webhook-secret` avec la même valeur que `WEBHOOK_SECRET`.

## E-mails envoyés aux élèves

Les modèles en français sont dans `supabase/email-templates/` (voir le README de ce dossier) : confirmation de compte, nouveau mot de passe, changement d'adresse.

## Ce qu'il faut savoir

- **Pas de prélèvement automatique.** Le mensuel donne 30 jours d'accès. L'élève refait un virement pour continuer, et « Résilier » arrête les rappels de renouvellement.
- **Vérification des virements.** C'est toi qui rapproches le reçu et ton relevé bancaire avant de valider : un reçu peut être falsifié.
- **Un reçu à la fois.** Un élève ne peut avoir qu'un seul reçu en attente. S'il est refusé, il peut en renvoyer un autre.
- **Simulateurs.** Le code des simulateurs (`public/js/sim.js`) et leurs commentaires en darija sont publics, car ils tournent dans le navigateur. Le contenu des cours, des exercices et des fiches est protégé.
- **Mentions légales.** Avant d'ouvrir au public, ajoute des conditions générales de vente, une politique de remboursement et une page de confidentialité.
- **E-mails.** Les e-mails de confirmation de compte viennent de Supabase (limités sur l'offre gratuite) : configure un SMTP pour la production.
- **Contenu.** Les rattachements classe/section/chapitre suivent la structure publique du programme et sont à valider avec le programme officiel. Les notes en darija sont à faire relire par un locuteur natif.

## Modifier le contenu

Le contenu source est dans `src/content/`. Après chaque modification :

```bash
node scripts/build-catalog.cjs
```

Puis exécute à nouveau toutes les parties `supabase/seed_part_*.sql` dans Supabase (il met à jour les cours existants) et déploie `public/js/catalog.js`.

## Tests des règles de sécurité

Les règles de `schema.sql` se testent sur un PostgreSQL ordinaire, avec un faux environnement Supabase :

```bash
psql -v ON_ERROR_STOP=1 -f test/supabase_stub.sql -f supabase/schema.sql -f test/schema_test.sql
```

Le test vérifie notamment : prix imposé, reçu rangé dans le dossier de l'élève, impossibilité de se déclarer payé ou de s'abonner soi-même, un seul reçu en attente, validation réservée aux administrateurs, durée ajoutée en cas de prolongation.

## Vérifier les corrigés

Chaque chapitre a 4 exercices corrigés (algorithme + Python) et une fiche de révision détaillée dont les exemples sont aussi exécutés. Le script exécute réellement chaque correction Python (ou SQL via SQLite) :

```bash
PYTHON=python3 node scripts/verify-exercises.cjs          # tous les chapitres
PYTHON=python3 node scripts/verify-exercises.cjs info-pour # un chapitre
```
(pandas et matplotlib sont nécessaires pour les chapitres Bac Économie.)

## Essai gratuit de 3 jours

Un chapitre est offert par classe pendant 3 jours (l'essai démarre à la première visite connectée) : 2ème Sc et Info → *Opérations élémentaires*, 3ème Info → *Algorithmes arithmétiques*, 3ème Sc → *Tableaux à une dimension*, Bac Sc et Info → *Tri à bulles*, Bac Éco → *Concepts et création d'une base de données*. Un seul essai par numéro de téléphone ; les comptes créés avant l'option n'y ont pas droit. Les règles sont dans `supabase/schema.sql` (`trial_lesson`, `trial_info`, politique RLS des leçons).

L'e-mail « essai terminé » part d'une tâche `pg_cron` (toutes les 15 minutes) qui appelle la fonction `notify-admin`. Mise en place, une seule fois :

1. Supabase → Database → Extensions : active **pg_cron** (et **pg_net**, déjà utilisé par les webhooks), puis relance `supabase/schema.sql`.
2. SQL Editor (remplace les deux valeurs ; ne les partage avec personne) :

```sql
insert into public.app_settings (key, value) values
  ('notify_url', 'https://VOTRE-PROJET.supabase.co/functions/v1/NOM-DE-LA-FONCTION'),
  ('webhook_secret', 'LA-MEME-VALEUR-QUE-WEBHOOK_SECRET')
on conflict (key) do update set value = excluded.value;
```
3. Redéploie la fonction avec le code de `supabase/functions/notify-admin/index.ts`.

## Réveil automatique et sauvegarde (plan gratuit de Supabase)

- **Réveil** : `.github/workflows/reveil-supabase.yml` appelle la fonction `ping` (définie dans `schema.sql`) tous les 2 jours pour que le projet ne se mette pas en pause. Secrets GitHub à créer : `SUPABASE_URL` et `SUPABASE_ANON_KEY` (la clé « publishable », la même que dans `config.js`). Relance `schema.sql` dans Supabase avant le premier essai.
- **Sauvegarde** : `outils/sauvegarde/` (à installer dans un dépôt **privé**, voir `LISEZ-MOI.md`). La copie est chiffrée et conservée 12 semaines.
- GitHub désactive les tâches planifiées d'un dépôt public sans activité depuis 60 jours : un `git push` de temps en temps les garde actives (ou les réactiver dans l'onglet Actions).

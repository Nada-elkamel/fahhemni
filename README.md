# Fahhemni (فهّمني)

Plateforme de cours d'informatique pour lycéens tunisiens (2ème année au Bac), avec explications en darija, exercices corrigés, fiches de révision et simulateurs pas à pas. Abonnement : 30 DT pour 30 jours ou 100 DT pour 365 jours.

## Architecture

| Rôle | Service | Où dans le dépôt |
|---|---|---|
| Site (pages statiques) | Cloudflare Pages | `public/` |
| Connexion, base de données, protection du contenu | Supabase | `supabase/schema.sql`, `supabase/seed_lessons.sql` |
| Création du paiement et confirmation | Cloudflare Pages Functions + Flouci | `functions/api/` |

Le contenu des cours n'est **pas** dans le site public : il est dans la table `lessons` de Supabase. Une règle de sécurité (RLS) ne le renvoie qu'aux élèves dont l'abonnement est actif. Le site public ne contient que les titres et le sommaire (`public/js/catalog.js`).

Le prix est fixé côté serveur (`functions/api/checkout.js`). L'abonnement est activé uniquement par le webhook de Flouci : le serveur vérifie la signature HMAC, redemande l'état du paiement à Flouci (statut `SUCCESS`) et contrôle le montant avant d'activer.

## Mise en ligne, étape par étape

### 1. Supabase
1. Crée un projet sur supabase.com.
2. SQL Editor : colle et exécute `supabase/schema.sql`, puis `supabase/seed_lessons.sql`. Si tu avais déjà exécuté une ancienne version de `schema.sql`, exécute `supabase/migrate_flouci.sql` à la place.
3. Authentication > Providers : garde « Email » activé. Authentication > URL Configuration : mets l'adresse de ton site dans « Site URL » et ajoute `https://TON-SITE/app.html` dans « Redirect URLs ».
4. Project Settings > API : note l'URL du projet, la clé `anon public` et la clé `service_role`.
5. Ouvre `public/js/config.js` et remplace `SUPABASE_URL` et `SUPABASE_ANON_KEY` (la clé anon est publique par conception). **Ne mets jamais la clé `service_role` dans ce fichier.**

### 2. Flouci
1. Crée un compte sur app.flouci.com et envoie les documents demandés (RNE). Tu reçois tout de suite des clés de **test**, avant la fin de la vérification de ton activité.
2. Dans le tableau de bord : ton compte marchand, **Accepter en ligne > API**. Copie le « Jeton public » (`FLOUCI_PUBLIC_KEY`) et le « Secret » (`FLOUCI_PRIVATE_KEY`) de **TEST APP**.
3. Pour la production : une fois « Paiements activés », crée une **Nouvelle clé API** et remplace les deux clés dans Cloudflare. L'adresse de l'API ne change pas.
4. Cartes de test (documentation Flouci) : Visa 4509 2111 1111 1119, 12/26, CVV 748 (réussit) ; MasterCard 5471 2511 1111 1116 (échoue).

### 3. Cloudflare Pages
1. Cloudflare > Workers & Pages > Create > Pages > Connect to Git : choisis ce dépôt.
2. Framework preset : None. Build command : vide. Build output directory : `public`.
3. Settings > Variables and Secrets (production) :

| Nom | Valeur | Type |
|---|---|---|
| `SUPABASE_URL` | URL du projet Supabase | texte |
| `SUPABASE_ANON_KEY` | clé anon | texte |
| `SUPABASE_SERVICE_ROLE_KEY` | clé service_role | **secret** |
| `FLOUCI_PUBLIC_KEY` | Jeton public Flouci | texte |
| `FLOUCI_PRIVATE_KEY` | Secret Flouci | **secret** |
| `SITE_URL` | adresse du site, par exemple `https://fahhemni.pages.dev` | texte |

4. Relance un déploiement après avoir saisi les variables.

### 4. Tester avant d'ouvrir
Avec les clés de test de Flouci : crée un compte, paie l'annuel, vérifie que le cours s'ouvre après le retour sur le site, puis que « Résilier » fonctionne sur un mensuel. Contrôle dans Supabase les tables `payments` (statut `paid`) et `subscriptions`.

## Ce qu'il faut savoir

- **Pas de prélèvement automatique.** Ce projet utilise des paiements uniques Flouci. Le mensuel donne donc 30 jours d'accès, l'élève repaie pour continuer, et « Résilier » arrête les rappels de renouvellement. C'est écrit ainsi dans les pages du site.
- **Simulateurs.** Le code des simulateurs (`public/js/sim.js`) et leurs commentaires en darija sont publics, car ils tournent dans le navigateur. Le contenu des cours, des exercices et des fiches est protégé.
- **Mentions légales.** Avant d'ouvrir au public, ajoute des conditions générales de vente, une politique de remboursement et une page de confidentialité.
- **E-mails.** Les e-mails de confirmation de compte viennent de Supabase (limités sur l'offre gratuite) : configure un SMTP pour la production.
- **Contenu.** Les rattachements classe/section/chapitre suivent la structure publique du programme et sont à valider avec le programme officiel. Les notes en darija sont à faire relire par un locuteur natif.

## Modifier le contenu

Le contenu source est dans `src/content/`. Après chaque modification :

```bash
node scripts/build-catalog.cjs
```

Puis exécute à nouveau `supabase/seed_lessons.sql` dans Supabase (il met à jour les cours existants) et déploie `public/js/catalog.js`.

## Tests

```bash
node test/functions.test.mjs
```

Ce test vérifie les fonctions de paiement avec de faux Supabase et Flouci : refus sans connexion, prix imposé par le serveur, signature du webhook, activation seulement quand Flouci confirme `SUCCESS` avec le bon montant.

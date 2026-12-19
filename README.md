# Fahhemni (فهّمني)

Plateforme de cours d'informatique pour lycéens tunisiens (2ème année au Bac), avec explications en darija, exercices corrigés, fiches de révision et simulateurs pas à pas. Abonnement : 30 DT pour 30 jours ou 100 DT pour 365 jours.

## Architecture

| Rôle | Service | Où dans le dépôt |
|---|---|---|
| Site (pages statiques) | Cloudflare Pages | `public/` |
| Connexion, base de données, protection du contenu | Supabase | `supabase/schema.sql`, `supabase/seed_lessons.sql` |
| Création du paiement et confirmation | Cloudflare Pages Functions + Konnect | `functions/api/` |

Le contenu des cours n'est **pas** dans le site public : il est dans la table `lessons` de Supabase. Une règle de sécurité (RLS) ne le renvoie qu'aux élèves dont l'abonnement est actif. Le site public ne contient que les titres et le sommaire (`public/js/catalog.js`).

Le prix est fixé côté serveur (`functions/api/checkout.js`). L'abonnement est activé uniquement par le webhook Konnect, après que le serveur a redemandé l'état du paiement à Konnect avec sa clé secrète.

## Mise en ligne, étape par étape

### 1. Supabase
1. Crée un projet sur supabase.com.
2. SQL Editor : colle et exécute `supabase/schema.sql`, puis `supabase/seed_lessons.sql`.
3. Authentication > Providers : garde « Email » activé. Authentication > URL Configuration : mets l'adresse de ton site dans « Site URL » et ajoute `https://TON-SITE/app.html` dans « Redirect URLs ».
4. Project Settings > API : note l'URL du projet, la clé `anon public` et la clé `service_role`.
5. Ouvre `public/js/config.js` et remplace `SUPABASE_URL` et `SUPABASE_ANON_KEY` (la clé anon est publique par conception). **Ne mets jamais la clé `service_role` dans ce fichier.**

### 2. Konnect
1. Crée un compte marchand Konnect et un portefeuille. Note son identifiant (`KONNECT_WALLET_ID`) et crée une clé d'API (`KONNECT_API_KEY`).
2. Commence en environnement de test (sandbox) de Konnect, puis passe en production.
3. Vérifie dans la documentation Konnect les adresses de base de l'API et les noms de champs de `functions/api/checkout.js` et `functions/api/konnect-webhook.js` : ils ont été écrits d'après la documentation publique et n'ont pas pu être testés contre le vrai service.

### 3. Cloudflare Pages
1. Cloudflare > Workers & Pages > Create > Pages > Connect to Git : choisis ce dépôt.
2. Framework preset : None. Build command : vide. Build output directory : `public`.
3. Settings > Variables and Secrets (production) :

| Nom | Valeur | Type |
|---|---|---|
| `SUPABASE_URL` | URL du projet Supabase | texte |
| `SUPABASE_ANON_KEY` | clé anon | texte |
| `SUPABASE_SERVICE_ROLE_KEY` | clé service_role | **secret** |
| `KONNECT_API_KEY` | clé API Konnect | **secret** |
| `KONNECT_WALLET_ID` | identifiant du portefeuille | texte |
| `KONNECT_BASE_URL` | adresse de base de l'API Konnect (test ou production), terminée par `/api/v2` | texte |
| `SITE_URL` | adresse du site, par exemple `https://fahhemni.pages.dev` | texte |

4. Relance un déploiement après avoir saisi les variables.

### 4. Tester avant d'ouvrir
Avec Konnect en mode test : crée un compte, paie l'annuel, vérifie que le cours s'ouvre après le retour sur le site, puis que « Résilier » fonctionne sur un mensuel. Contrôle dans Supabase les tables `payments` (statut `paid`) et `subscriptions`.

## Ce qu'il faut savoir

- **Pas de prélèvement automatique.** Konnect traite des paiements uniques, pas des abonnements récurrents. Le mensuel donne donc 30 jours d'accès, l'élève repaie pour continuer, et « Résilier » arrête les rappels de renouvellement. C'est écrit ainsi dans les pages du site.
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

Ce test vérifie les fonctions de paiement avec de faux Supabase et Konnect : refus sans connexion, prix imposé par le serveur, activation seulement quand Konnect confirme.

# Fahhemni (فهّمني)

Plateforme de cours et fiches de révision pour lycéens tunisiens, avec explications en darija. Abonnement : 30 DT/mois ou 100 DT/an.

Ce dossier est un prototype statique : HTML, CSS et JS, sans build. Ouvre `index.html` pour le voir.

## Hébergement gratuit
- **Site** : Cloudflare Pages ou GitHub Pages. Pousse ce dossier sur GitHub, puis connecte le dépôt (build vide, dossier racine `/`).
- **Comptes et base de données** : Supabase (offre gratuite). Auth par e-mail, table `subscriptions`.
- **Paiement** : Konnect, Paymee ou Flouci (cartes tunisiennes, e-DINAR). Le webhook de confirmation tourne dans une Cloudflare Pages Function (gratuit) qui écrit dans `subscriptions`.

## Ce qui est factice dans le prototype
1. Connexion et paiement sont simulés dans `localStorage` (`js/app.js`). À remplacer par Supabase Auth et la redirection vers la passerelle de paiement.
2. Le contenu des leçons est dans `js/data.js`, donc lisible par tous. En production, mets-le dans une table Supabase protégée par RLS : lecture seulement si un abonnement actif existe.
3. Les vidéos filmées à la main : héberge-les chez un service qui supporte les liens signés (Bunny Stream, Cloudflare R2 + URL signée). Un lien YouTube non répertorié se partage trop facilement.
4. Le catalogue (niveau, section, chapitre) est un exemple. Vérifie chaque rattachement avec le programme officiel du Ministère avant publication.

## Schéma Supabase minimal
```sql
create table subscriptions (
  user_id uuid references auth.users primary key,
  plan text check (plan in ('monthly','annual')),
  active_until timestamptz not null
);
alter table subscriptions enable row level security;
create policy "own row" on subscriptions for select using (auth.uid() = user_id);
```

## Structure du programme
Les chapitres suivent la liste publique de sahalha.tn par classe (2ème Sc/Info, 3ème Sc/Info, Bac Sc/Info, Bac Éco). Les textes, exercices et notes en darija sont rédigés pour ce projet, sans reprise de contenu. À valider avec le programme officiel du Ministère. `js/curriculum2.js` contient le sommaire par classe (`TOC`).

## Vidéos
L'onglet « Tableau à la main » est une animation générée à partir de chaque cours. Les vraies vidéos filmées stylo en main restent à tourner : ajouter un champ `video` (lien signé) par leçon.

## Simulateur « pas à pas »
`js/sim.js` exécute 10 algorithmes du programme étape par étape (tris bulles, sélection, insertion, recherche dichotomique, Euclide, Fibonacci, binaire, boucle Pour, tableaux, Tant que) avec le code surligné, les variables et le commentaire en darija. L'élève peut saisir ses propres valeurs. Pour ajouter un simulateur : ajouter une entrée `SIMS['id-de-la-lecon']`.

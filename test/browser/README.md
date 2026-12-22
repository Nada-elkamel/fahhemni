# Tests dans le navigateur

Ces tests utilisent Playwright et un faux Supabase (aucune donnée réelle). Pour les lancer :

```bash
cd public && python3 -m http.server 8775 &
# adapter le port dans les fichiers si besoin, puis :
node test/browser/qa.cjs      # connexion, déconnexion, classe de l'élève, protection contre l'injection de code
node test/browser/sweep.cjs   # ouvre chaque cours et chaque onglet dans chaque classe
node test/browser/session-unique.cjs  # session unique, référence de virement
node test/browser/essai-gratuit.cjs  # essai gratuit de 3 jours
node test/browser/fin-abonnement.cjs  # fermeture des cours à la fin de l'abonnement
node test/browser/admin.cjs   # administration : reçus, élèves, changement de classe
```

Les ports utilisés dans les fichiers (8771, 8772, 8769) sont à remplacer par celui du serveur local.

Le test de l'archivage des reçus (admin.cjs) a besoin de `jszip` : `npm install jszip` dans un dossier de travail, puis `JSZIP_LIB=<dossier>/node_modules/jszip JSZIP_JS=<dossier>/node_modules/jszip/dist/jszip.min.js node test/browser/admin.cjs`.

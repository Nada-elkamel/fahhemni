# Tests dans le navigateur

Ces tests utilisent Playwright et un faux Supabase (aucune donnée réelle). Pour les lancer :

```bash
cd public && python3 -m http.server 8775 &
# adapter le port dans les fichiers si besoin, puis :
node test/browser/qa.cjs      # connexion, déconnexion, classe de l'élève, protection contre l'injection de code
node test/browser/sweep.cjs   # ouvre chaque cours et chaque onglet dans chaque classe
node test/browser/session-filigrane.cjs  # session unique, filigrane, référence de virement
node test/browser/admin.cjs   # administration : reçus, élèves, changement de classe
```

Les ports utilisés dans les fichiers (8771, 8772, 8769) sont à remplacer par celui du serveur local.

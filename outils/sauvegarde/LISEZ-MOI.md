# Sauvegarde hebdomadaire de la base (dépôt PRIVÉ)

La copie contient les noms, téléphones et e-mails des élèves : elle ne doit **jamais** être dans le dépôt public du site.

1. Crée un dépôt GitHub **privé**, par exemple `fahhemni-sauvegardes`.
2. Dans ce dépôt, crée le fichier `.github/workflows/sauvegarde.yml` avec le contenu de `sauvegarde-hebdomadaire.yml`.
3. Supabase → bouton **Connect** → **Session pooler** : copie l'adresse (`postgresql://postgres.xxxx:[YOUR-PASSWORD]@…pooler.supabase.com:5432/postgres`) et remplace `[YOUR-PASSWORD]` par le mot de passe de la base (Project Settings → Database → Reset database password si tu l'as oublié).
4. Dans le dépôt privé : Settings → Secrets and variables → Actions → New repository secret :
   - `SUPABASE_DB_URL` : l'adresse ci-dessus ;
   - `BACKUP_PASSPHRASE` : une longue phrase secrète. **Note-la ailleurs** : sans elle, les sauvegardes sont illisibles.
5. Onglet Actions → « Sauvegarde hebdomadaire Fahhemni » → **Run workflow** pour un premier essai.
6. Vérifie : un fichier `backups/fahhemni-AAAA-MM-JJ.tar.gz.gpg` apparaît dans le dépôt.

Lire une sauvegarde : `gpg -d fahhemni-AAAA-MM-JJ.tar.gz.gpg | tar xz` (la phrase secrète est demandée). On obtient `public-….sql` (application) et `auth-….sql` (comptes).

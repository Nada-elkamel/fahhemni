// Fiches de révision détaillées (4/4) : Bac Économie et gestion (Access, SQL, Pandas).

const SQL_TABLES = "CREATE TABLE Classes (IdClasse INTEGER PRIMARY KEY, Libelle TEXT); CREATE TABLE Eleves (IdEleve INTEGER PRIMARY KEY, Nom TEXT, IdClasse INTEGER, Moyenne REAL); INSERT INTO Classes VALUES (1,'4 Eco 1'),(2,'4 Eco 2'); INSERT INTO Eleves VALUES (1,'Aya',1,15.5),(2,'Sami',1,9.0),(3,'Nour',2,17.0),(4,'Karim',2,12.5),(5,'Lina',1,13.0);";
const PD_DF = 'import pandas as pd\ndf = pd.DataFrame({"Produit": ["Stylo", "Cahier", "Règle"], "Ville": ["Tunis", "Sfax", "Tunis"], "Prix": [1.5, 2.25, 1.75], "Quantite": [100, 40, 60]})';

Y('info-access-1', {
  sections: [
    Fsec('Vocabulaire d\'une base de données',
      hT(['Terme', 'Définition', 'Exemple'], [
        ['Base de données', 'ensemble organisé de données reliées entre elles', 'Gestion du lycée'],
        ['Table', 'décrit <b>un seul type d\'objet</b>', 'Eleves, Classes'],
        ['Champ', 'une colonne : une propriété', 'Nom, DateNaissance'],
        ['Enregistrement', 'une ligne : un objet précis', 'l\'élève n° 3'],
        ['Clé primaire', 'champ(s) <b>unique et jamais vide</b> qui identifie la ligne', 'IdEleve (NuméroAuto)'],
        ['Clé étrangère', 'champ qui renvoie à la clé primaire d\'une autre table', 'Eleves.IdClasse'],
      ])),
    Fsec('Types de champs dans Access',
      hT(['Type', 'Usage', 'Exemple'], [
        ['Texte court', 'noms, adresses (255 caractères maximum)', 'Sami'],
        ['Texte long', 'longs commentaires', 'remarques'],
        ['Numérique', 'entiers ou réels (à choisir)', '15 ; 13,5'],
        ['Date/Heure', 'dates', '21/07/2008'],
        ['Monétaire', 'montants', '120,500'],
        ['Oui/Non', 'booléen', 'Délégué'],
        ['NuméroAuto', 'numéro unique donné par Access', '1, 2, 3…'],
      ]) + hP('Le numéro de téléphone est un <b>Texte</b> (on ne calcule pas avec, et le 0 du début doit rester).')),
    Fsec('Relations entre tables',
      hT(['Relation', 'Comment la représenter'], [
        ['<b>Un à plusieurs</b> (1-n) : une classe, plusieurs élèves', 'la <b>clé étrangère</b> va du côté « plusieurs » (Eleves.IdClasse → Classes.IdClasse)'],
        ['<b>Plusieurs à plusieurs</b> : élèves et matières', 'une <b>table intermédiaire</b> (Notes) avec deux clés étrangères ; clé primaire = (IdEleve, IdMatiere)'],
      ]) +
      hD(`// Dans Access : Outils de base de données > Relations
// tirer Classes.IdClasse sur Eleves.IdClasse
// cocher « Appliquer l'intégrité référentielle »`, `CREATE TABLE Classes (
   IdClasse INTEGER PRIMARY KEY,
   Libelle TEXT NOT NULL
);
CREATE TABLE Eleves (
   IdEleve INTEGER PRIMARY KEY,
   Nom TEXT NOT NULL,
   IdClasse INTEGER,
   FOREIGN KEY (IdClasse) REFERENCES Classes(IdClasse)
);`, ['Dans Access', 'En SQL']) +
      hP('<b>Intégrité référentielle</b> : Access interdit une clé étrangère qui n\'existe pas dans la table liée, et la suppression d\'une ligne encore utilisée (sauf suppression en cascade).')),
    Fsec('Créer une base dans Access, pas à pas',
      hOL('Fichier → Nouveau → <b>Base de données vide</b>.', 'Création → Table, puis <b>Mode Création</b>.', 'Saisir les <b>champs</b> et choisir leur type.', 'Sélectionner l\'identifiant → <b>Clé primaire</b>.', 'Enregistrer chaque table, puis définir les <b>relations</b>.')),
  ],
  pieges: [
    'Tout mettre dans <b>une seule table</b> : informations répétées dans chaque ligne.',
    'Oublier la <b>clé primaire</b> ou choisir un champ qui peut se répéter (le nom).',
    'Clé étrangère du <b>mauvais côté</b> de la relation.',
    'Téléphone en type Numérique : le 0 disparaît.',
    'Oublier l\'<b>intégrité référentielle</b>.',
    'Clé primaire et clé étrangère de types incompatibles.',
  ],
});

Y('info-access-2', {
  sections: [
    Fsec('Structure d\'une requête de sélection',
      hQ(`SELECT Nom, Moyenne
FROM Eleves
WHERE Moyenne >= 10
ORDER BY Moyenne DESC;`, SQL_TABLES, [['Nour', 17.0], ['Aya', 15.5], ['Lina', 13.0], ['Karim', 12.5]]) +
      hT(['Clause', 'Rôle', 'Grille Access'], [
        [hCode('SELECT'), 'champs à afficher (<code>*</code> = tous)', 'ligne « Champ » / « Afficher »'],
        [hCode('FROM'), 'table(s) utilisée(s)', 'ligne « Table »'],
        [hCode('WHERE'), 'filtre sur les <b>lignes</b>', 'ligne « Critères »'],
        [hCode('ORDER BY'), 'tri (<code>ASC</code> croissant, <code>DESC</code> décroissant)', 'ligne « Tri »'],
      ])),
    Fsec('Conditions du WHERE',
      hT(['Condition', 'Exemple'], [
        ['Comparaison <code>= &lt;&gt; &gt; &lt; &gt;= &lt;=</code>', hCode('WHERE Moyenne >= 10')],
        ['Texte entre <b>apostrophes</b>', hCode("WHERE Nom = 'Aya'")],
        ['Intervalle', hCode('WHERE Moyenne BETWEEN 12 AND 15')],
        ['Liste de valeurs', hCode('WHERE IdClasse IN (1, 3)')],
        ['ET / OU / NON', hCode('WHERE IdClasse = 1 AND Moyenne > 10')],
        ['Motif de texte (Access : <code>*</code> ; SQL standard : <code>%</code>)', hCode("WHERE Nom LIKE 'A*'")],
        ['Valeur vide', hCode('WHERE Moyenne IS NULL')],
      ]) + hQ("SELECT Nom FROM Eleves WHERE Moyenne BETWEEN 12 AND 15 ORDER BY IdEleve;", SQL_TABLES, [['Karim'], ['Lina']])),
    Fsec('Champs calculés et fonctions d\'agrégation',
      hQ(`SELECT Nom, Moyenne * 5 AS Sur100
FROM Eleves
ORDER BY IdEleve;`, SQL_TABLES, [['Aya', 77.5], ['Sami', 45.0], ['Nour', 85.0], ['Karim', 62.5], ['Lina', 65.0]]) +
      hT(['Fonction', 'Rôle'], [[hCode('COUNT(*)'), 'nombre de lignes'], [hCode('SUM(champ)'), 'somme'], [hCode('AVG(champ)'), 'moyenne'], [hCode('MIN / MAX'), 'plus petite / plus grande valeur']]) +
      hQ('SELECT COUNT(*) AS Effectif, AVG(Moyenne) AS MoyenneGenerale FROM Eleves;', SQL_TABLES, [[5, 13.4]])),
    Fsec('GROUP BY, HAVING et jointure',
      hQ(`SELECT Classes.Libelle, COUNT(*) AS Effectif, AVG(Eleves.Moyenne) AS MoyenneClasse
FROM Classes INNER JOIN Eleves
     ON Classes.IdClasse = Eleves.IdClasse
GROUP BY Classes.Libelle
HAVING AVG(Eleves.Moyenne) > 13;`, SQL_TABLES, [['4 Eco 2', 2, 14.75]]) +
      hT(['', 'WHERE', 'HAVING'], [['Filtre', 'les <b>lignes</b> avant le regroupement', 'les <b>groupes</b> après le regroupement'], ['Utilise', 'les champs', 'les fonctions d\'agrégation']]) +
      hP('<b>Jointure</b> : <code>INNER JOIN … ON clé primaire = clé étrangère</code>. Tout champ du <code>SELECT</code> est soit dans le <code>GROUP BY</code>, soit dans une fonction d\'agrégation.')),
  ],
  pieges: [
    'Oublier les <b>apostrophes</b> autour d\'un texte (ou en mettre autour d\'un nombre).',
    'Confondre <code>WHERE</code> et <code>HAVING</code>.',
    'Un champ du <code>SELECT</code> absent du <code>GROUP BY</code> et sans agrégat.',
    'Jointure <b>sans ON</b> : toutes les combinaisons de lignes.',
    '<code>= NULL</code> au lieu de <code>IS NULL</code>.',
    '<code>LIKE \'A%\'</code> dans Access : il faut <code>*</code> (ou <code>?</code> pour un caractère).',
  ],
});

Y('info-access-3', {
  sections: [
    Fsec('Les requêtes action',
      hT(['But', 'Requête Access', 'SQL'], [
        ['Ajouter des lignes', 'Ajout', hCode('INSERT INTO … VALUES …')],
        ['Modifier des valeurs', 'Mise à jour', hCode('UPDATE … SET … WHERE …')],
        ['Supprimer des lignes', 'Suppression', hCode('DELETE FROM … WHERE …')],
        ['Créer une table à partir d\'une sélection', 'Création de table', hCode('SELECT … INTO … FROM …')],
      ]) + hP('Une requête action <b>modifie la base</b> : faire une copie de sauvegarde avant de l\'exécuter.')),
    Fsec('INSERT, UPDATE, DELETE',
      hQ(`INSERT INTO Produits (IdProduit, Nom, Prix, Stock, Categorie)
VALUES (4, 'Cahier', 2.5, 100, 'Papeterie');
SELECT COUNT(*) FROM Produits;`, "CREATE TABLE Produits (IdProduit INTEGER PRIMARY KEY, Nom TEXT, Prix REAL, Stock INTEGER, Categorie TEXT); INSERT INTO Produits VALUES (1,'Jus',2.0,50,'Boisson'),(2,'Eau',1.0,200,'Boisson'),(3,'Stylo',1.5,0,'Papeterie');", [[4]]) +
      hQ(`UPDATE Produits
SET Prix = Prix * 1.1
WHERE Categorie = 'Boisson';
SELECT Nom, ROUND(Prix, 2) FROM Produits ORDER BY IdProduit;`, "CREATE TABLE Produits (IdProduit INTEGER PRIMARY KEY, Nom TEXT, Prix REAL, Stock INTEGER, Categorie TEXT); INSERT INTO Produits VALUES (1,'Jus',2.0,50,'Boisson'),(2,'Eau',1.0,200,'Boisson'),(3,'Stylo',1.5,0,'Papeterie');", [['Jus', 2.2], ['Eau', 1.1], ['Stylo', 1.5]]) +
      hQ(`DELETE FROM Produits
WHERE Stock = 0;
SELECT Nom FROM Produits ORDER BY IdProduit;`, "CREATE TABLE Produits (IdProduit INTEGER PRIMARY KEY, Nom TEXT, Prix REAL, Stock INTEGER, Categorie TEXT); INSERT INTO Produits VALUES (1,'Jus',2.0,50,'Boisson'),(2,'Eau',1.0,200,'Boisson'),(3,'Stylo',1.5,0,'Papeterie');", [['Jus'], ['Eau']]) +
      hP('Dans <code>INSERT</code>, les valeurs suivent <b>l\'ordre des champs</b> ; texte entre apostrophes ; décimal avec un <b>point</b>.')),
    Fsec('Lire, insérer, modifier, supprimer',
      hT(['Opération', 'À la main', 'SQL'], [['Lire', 'feuille de données, tri, filtre', hCode('SELECT … FROM … WHERE …')], ['Insérer', 'dernière ligne vide *', hCode('INSERT INTO … VALUES …')], ['Modifier', 'cliquer dans la cellule', hCode('UPDATE … SET … WHERE …')], ['Supprimer', 'ligne sélectionnée + Suppr', hCode('DELETE FROM … WHERE …')]])),
    Fsec('La méthode sûre',
      hOL('Écrire d\'abord la requête comme une <b>sélection</b> (même WHERE) et vérifier les lignes affichées.', 'Faire une <b>sauvegarde</b> de la base.', 'Transformer en requête action et cliquer sur <b>Exécuter</b> (!).', 'Access annonce « N lignes » : vérifier que N est le nombre attendu avant de confirmer.') +
      hP('Archiver = <b>ajouter</b> dans l\'archive <b>puis</b> supprimer (jamais l\'inverse).')),
    Fsec('Importer des données externes',
      hOL('<b>Données externes → Nouvelle source de données → Fichier → Excel</b> (ou Fichier texte).', 'Choisir « <b>Importer les données dans une nouvelle table</b> ».', 'Cocher « <b>La première ligne contient les en-têtes</b> ».', 'Vérifier le <b>type</b> de chaque champ, choisir la <b>clé primaire</b>, nommer la table.') +
      hT(['', 'Importer', 'Lier'], [['Données', 'copiées dans la base', 'restent dans le fichier source'], ['Mise à jour', 'il faut réimporter', 'toujours à jour']])),
  ],
  pieges: [
    '<code>UPDATE</code> ou <code>DELETE</code> <b>sans WHERE</b> : toute la table est touchée.',
    'Exécuter sans avoir vérifié avec un <code>SELECT</code>.',
    'Valeurs d\'un <code>INSERT</code> dans un autre ordre que les champs.',
    'Virgule décimale dans une requête SQL (il faut un point).',
    'Importer sans cocher les en-têtes : la première ligne devient une donnée.',
    'Archiver dans le mauvais ordre : supprimer avant d\'avoir copié.',
  ],
});

Y('info-export', {
  sections: [
    Fsec('Le trajet : Access → fichier → Python',
      hOL('Préparer le résultat voulu avec une <b>requête</b> dans Access.', '<b>Exporter</b> la requête vers un fichier CSV ou Excel.', '<b>Lire</b> le fichier avec Pandas.') +
      hT(['', 'CSV', 'Excel (.xlsx)'], [['Contenu', 'texte brut, une ligne par enregistrement', 'classeur (feuilles, mise en forme)'], ['Lecture', hCode('pd.read_csv()'), hCode('pd.read_excel()')], ['Pour l\'analyse', '<b>recommandé</b> (simple, léger)', 'si les données sont déjà en Excel']])),
    Fsec('Exporter depuis Access',
      hOL('Sélectionner la table ou la requête.', '<b>Données externes → Exporter → Fichier texte</b> (ou Excel).', 'Choisir <b>Délimité</b>, séparateur <b>point-virgule</b>.', 'Cocher « <b>Inclure les noms de champs sur la première ligne</b> ».', 'Choisir l\'encodage <b>UTF-8</b>, terminer, puis <b>vérifier</b> le fichier dans le Bloc-notes.')),
    Fsec('Lire et vérifier avec Pandas',
      hPy(`import pandas as pd

df = pd.read_csv("ventes.csv", sep=";", decimal=",", encoding="utf-8")
print(df.head())
print(df.shape)
print(df.dtypes)`) +
      hT(['Option', 'Rôle', 'Si on l\'oublie'], [
        [hCode('sep=";"'), 'séparateur de colonnes d\'Access', 'tout dans <b>une seule colonne</b>'],
        [hCode('decimal=","'), 'virgule décimale française', 'prix lus comme du <b>texte</b>'],
        [hCode('encoding="utf-8"'), 'accents conservés', '« RÃ¨gle » au lieu de « Règle »'],
      ]) +
      hCk('(lire().shape, list(lire().columns))', '((2, 2), ["Produit", "Prix"])', 'import pandas as pd\ndef lire():\n    f = open("v.csv", "w", encoding="utf-8")\n    f.write("Produit;Prix\\nStylo;1,5\\nCahier;2,25\\n")\n    f.close()\n    return pd.read_csv("v.csv", sep=";", decimal=",", encoding="utf-8")')),
    Fsec('Enregistrer un résultat',
      hPy('df.to_csv("resultat.csv", sep=";", decimal=",", index=False, encoding="utf-8-sig")') +
      hP('<code>index=False</code> évite une colonne de numéros ; <code>utf-8-sig</code> aide Excel à lire les accents.')),
  ],
  pieges: [
    'Mauvais <b>séparateur</b> : une seule colonne.',
    '<b>Décimale</b> mal gérée : les prix sont du texte (<code>object</code>).',
    'Mauvais <b>encodage</b> : accents déformés.',
    'Oublier « Inclure les noms de champs » à l\'export.',
    'Exporter la table brute alors qu\'une requête préparerait les bonnes données.',
    'Fichier introuvable : le CSV doit être dans le dossier du programme (ou donner le chemin).',
  ],
});

Y('info-pandas-1', {
  sections: [
    Fsec('Python minimum',
      hT(['Notion', 'Exemple', 'Remarque'], [
        ['Variables et types', hCode('prix = 12.5 ; n = 3 ; nom = "Stylo"'), 'int, float, str, bool ; pas de déclaration'],
        ['Liste', hEx('[1.5, 2.25, 1.75][0]', '1.5'), 'indices à partir de <b>0</b>'],
        ['Dictionnaire', hEx('{"Stylo": 100, "Cahier": 40}["Cahier"]', '40'), 'clé → valeur'],
        ['Condition', hCode('if note >= 10: … else: …'), 'deux-points et indentation'],
        ['Boucle', hCode('for p in prix: …'), 'parcourt les éléments'],
        ['Fonction', hCode('def ttc(ht, tva): return ht * (1 + tva / 100)'), hEx('ttc(100, 19)', '119.0', 'def ttc(ht, tva):\n    return ht * (1 + tva / 100)')],
      ])),
    Fsec('DataFrame et Series',
      hP('Un <b>DataFrame</b> est un tableau (lignes = enregistrements, colonnes = champs), comme une table Access. Une colonne est une <b>Series</b>.') +
      hPy(PD_DF.replace('import pandas as pd\n', 'import pandas as pd\n\n')) +
      hTR(['', 'Produit', 'Ville', 'Prix', 'Quantite'], [['0', 'Stylo', 'Tunis', '1.5', '100'], ['1', 'Cahier', 'Sfax', '2.25', '40'], ['2', 'Règle', 'Tunis', '1.75', '60']])),
    Fsec('Découvrir un tableau',
      hT(['Instruction', 'Rôle', 'Résultat avec le tableau ci-dessus'], [
        [hCode('df.head(n)'), 'n premières lignes', '—'],
        [hCode('df.shape'), '(lignes, colonnes)', hEx('df.shape', '(3, 4)', PD_DF)],
        [hCode('len(df)'), 'nombre de lignes', hEx('len(df)', '3', PD_DF)],
        [hCode('df.columns'), 'noms des colonnes', hEx('list(df.columns)', '["Produit", "Ville", "Prix", "Quantite"]', PD_DF)],
        [hCode('df["Prix"]'), 'une colonne', hEx('df["Prix"].max()', '2.25', PD_DF)],
        [hCode('df[["Produit", "Prix"]]'), 'plusieurs colonnes (<b>deux</b> crochets)', hEx('list(df[["Produit", "Prix"]].columns)', '["Produit", "Prix"]', PD_DF)],
        [hCode('df["Ville"].unique()'), 'valeurs différentes', hEx('list(df["Ville"].unique())', '["Tunis", "Sfax"]', PD_DF)],
      ])),
    Fsec('Lire un fichier CSV',
      hPy('df = pd.read_csv("ventes.csv", sep=";", decimal=",", encoding="utf-8")\nprint(df.head())\nprint(df.dtypes)') +
      hP('<code>dtypes</code> : <code>int64</code> / <code>float64</code> = nombres ; <code>object</code> = texte (à vérifier pour les prix !).')),
  ],
  pieges: [
    'Oublier <code>import pandas as pd</code>.',
    'Faute dans le <b>nom d\'une colonne</b> (<code>KeyError</code>) : vérifier avec <code>df.columns</code>.',
    'Oublier <code>sep</code> et <code>decimal</code> dans <code>read_csv</code>.',
    '<code>df["A", "B"]</code> au lieu de <code>df[["A", "B"]]</code>.',
    'Confondre un attribut sans parenthèses (<code>df.shape</code>) et une méthode (<code>df.head()</code>).',
    'Indices d\'une liste à partir de 1 : ils commencent à 0.',
  ],
});

Y('info-pandas-2', {
  sections: [
    Fsec('Sélectionner lignes et colonnes',
      hT(['Instruction', 'Rôle', 'Exemple (tableau Produit / Ville / Prix / Quantite)'], [
        [hCode('df.iloc[i]'), 'ligne par <b>position</b>', hEx('df.iloc[0]["Produit"]', '"Stylo"', PD_DF)],
        [hCode('df.loc[i, "Col"]'), 'ligne par <b>étiquette</b> (index), colonne par nom', hEx('df.loc[1, "Produit"]', '"Cahier"', PD_DF)],
        [hCode('df.iloc[1:3]'), 'lignes de position 1 et 2 (fin <b>exclue</b>)', hEx('len(df.iloc[1:3])', '2', PD_DF)],
        [hCode('df.loc[0:1]'), 'lignes d\'index 0 à 1 (fin <b>incluse</b>)', hEx('len(df.loc[0:1])', '2', PD_DF)],
      ])),
    Fsec('Filtrer (équivalent du WHERE)',
      hT(['Condition', 'Instruction', 'Résultat'], [
        ['Simple', hCode('df[df["Prix"] > 1.6]'), hEx('df[df["Prix"] > 1.6]["Produit"].tolist()', '["Cahier", "Règle"]', PD_DF)],
        ['Égalité', hCode('df[df["Ville"] == "Tunis"]'), hEx('len(df[df["Ville"] == "Tunis"])', '2', PD_DF)],
        ['ET', hCode('df[(c1) & (c2)]'), hEx('df[(df["Prix"] > 1.6) & (df["Ville"] == "Tunis")]["Produit"].tolist()', '["Règle"]', PD_DF)],
        ['OU', hCode('df[(c1) | (c2)]'), hEx('len(df[(df["Ville"] == "Sfax") | (df["Prix"] < 1.6)])', '2', PD_DF)],
        ['Dans une liste', hCode('df["Ville"].isin([…])'), hEx('len(df[df["Ville"].isin(["Sfax"])])', '1', PD_DF)],
      ]) + hP('<b>Chaque condition entre parenthèses</b>, et <code>&amp;</code> (et), <code>|</code> (ou), <code>~</code> (non) : jamais <code>and</code>, <code>or</code>, <code>not</code>.')),
    Fsec('Trier, calculer, renommer',
      hT(['But', 'Instruction', 'Résultat'], [
        ['Trier', hCode('df.sort_values("Prix", ascending=False)'), hEx('df.sort_values("Prix", ascending=False)["Produit"].tolist()', '["Cahier", "Règle", "Stylo"]', PD_DF)],
        ['Nouvelle colonne', hCode('df["Total"] = df["Prix"] * df["Quantite"]'), hEx('(df["Prix"] * df["Quantite"]).tolist()', '[150.0, 90.0, 105.0]', PD_DF)],
        ['Renommer', hCode('df.rename(columns={"Quantite": "Qte"})'), hEx('list(df.rename(columns={"Quantite": "Qte"}).columns)[-1]', '"Qte"', PD_DF)],
        ['Supprimer une colonne', hCode('df.drop(columns=["Ville"])'), hEx('"Ville" in df.drop(columns=["Ville"]).columns', 'False', PD_DF)],
      ]) + hP('<code>sort_values</code>, <code>rename</code> et <code>drop</code> <b>renvoient un nouveau tableau</b> : il faut <b>réaffecter</b> (<code>df = df.sort_values(…)</code>).')),
    Fsec('Valeurs manquantes',
      hT(['Instruction', 'Rôle', 'Exemple'], [
        [hCode('s.isna()'), 'repère les valeurs manquantes (NaN)', hEx('int(pd.Series([1.0, None, 3.0]).isna().sum())', '1', 'import pandas as pd')],
        [hCode('df.dropna()'), 'supprime les lignes incomplètes', hEx('len(pd.DataFrame({"a": [1.0, None]}).dropna())', '1', 'import pandas as pd')],
        [hCode('s.fillna(valeur)'), 'remplace par une valeur', hEx('pd.Series([1.0, None]).fillna(0).tolist()', '[1.0, 0.0]', 'import pandas as pd')],
        [hCode('s.fillna(s.mean())'), 'remplace par la moyenne', hEx('pd.Series([10.0, None, 14.0]).fillna(12.0).tolist()', '[10.0, 12.0, 14.0]', 'import pandas as pd')],
      ])),
  ],
  pieges: [
    'Oublier les <b>parenthèses</b> autour de chaque condition avec <code>&amp;</code> ou <code>|</code>.',
    '<code>and</code> / <code>or</code> au lieu de <code>&amp;</code> / <code>|</code>.',
    'Croire que <code>sort_values</code>, <code>rename</code> ou <code>drop</code> modifient le tableau : il faut <b>réaffecter</b>.',
    'Confondre <code>loc</code> (étiquette, fin incluse) et <code>iloc</code> (position, fin exclue).',
    '<code>=</code> (affectation) au lieu de <code>==</code> (comparaison) dans un filtre.',
    'Ignorer les valeurs manquantes avant de calculer.',
  ],
});

Y('info-pandas-3', {
  sections: [
    Fsec('Statistiques de base',
      hT(['Instruction', 'Rôle', 'Résultat (Prix : 1.5, 2.25, 1.75)'], [
        [hCode('s.sum()'), 'somme', hEx('df["Prix"].sum()', '5.5', PD_DF)],
        [hCode('s.max() / s.min()'), 'extrêmes', hEx('df["Prix"].min()', '1.5', PD_DF)],
        [hCode('s.median()'), 'médiane', hEx('df["Prix"].median()', '1.75', PD_DF)],
        [hCode('s.count()'), 'valeurs non vides', hEx('df["Prix"].count()', '3', PD_DF)],
        [hCode('s.mean() / s.std()'), 'moyenne / écart-type', '—'],
        [hCode('df.describe()'), 'résumé de toutes les colonnes numériques', '—'],
      ])),
    Fsec('Compter et regrouper',
      hT(['But', 'Instruction', 'Résultat'], [
        ['Effectif de chaque valeur', hCode('df["Ville"].value_counts()'), hEx('df["Ville"].value_counts().to_dict()', '{"Tunis": 2, "Sfax": 1}', PD_DF)],
        ['Somme par groupe', hCode('df.groupby("Ville")["Quantite"].sum()'), hEx('df.groupby("Ville")["Quantite"].sum().to_dict()', '{"Sfax": 40, "Tunis": 160}', PD_DF)],
        ['Plusieurs calculs', hCode('df.groupby("Ville").agg({"Prix": "mean", "Quantite": "sum"})'), '—'],
        ['Meilleur groupe', hCode('….idxmax()'), hEx('df.groupby("Ville")["Quantite"].sum().idxmax()', '"Tunis"', PD_DF)],
      ]) + hP('<code>groupby</code> est l\'équivalent de <code>GROUP BY</code> : « regroupe par Ville, prends Quantite, fais la somme ». Il faut <b>toujours</b> une fonction d\'agrégation ensuite.')),
    Fsec('Représenter avec matplotlib',
      hPy(`import matplotlib.pyplot as plt

ca = df.groupby("Ville")["Total"].sum()
ca.plot(kind="bar")
plt.title("Chiffre d'affaires par ville")
plt.xlabel("Ville")
plt.ylabel("DT")
plt.show()`) +
      hT(['Je veux montrer…', 'Graphique', 'Instruction'], [
        ['comparer des catégories', 'barres', hCode('kind="bar"')],
        ['une évolution dans le temps', 'courbe', hCode('kind="line"')],
        ['la part de chaque catégorie', 'secteurs', hCode('kind="pie"')],
        ['la répartition de valeurs', 'histogramme', hCode('kind="hist"')],
      ]) + hP('Sans <code>plt.show()</code> (ou <code>plt.savefig("image.png")</code>), rien ne s\'affiche.')),
    Fsec('Le schéma de toute analyse',
      hOL('<b>Charger</b> : <code>pd.read_csv(…)</code>', '<b>Préparer</b> : nouvelles colonnes, valeurs manquantes', '<b>Analyser</b> : filtre, <code>groupby</code>, statistiques', '<b>Représenter</b> : <code>plot</code>, titre, axes, <code>show()</code>')),
  ],
  pieges: [
    'Oublier <code>plt.show()</code> : aucun graphique n\'apparaît.',
    '<code>groupby</code> sans fonction d\'agrégation ensuite.',
    'Calculer la moyenne d\'une colonne de <b>texte</b> (type <code>object</code>) : convertir d\'abord.',
    'Choisir un graphique inadapté (camembert avec 20 catégories).',
    'Oublier le titre et le nom des axes.',
    'Confondre <code>value_counts()</code> (compte les lignes) et <code>sum()</code> (additionne des valeurs).',
  ],
});

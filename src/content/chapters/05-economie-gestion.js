// Bac Économie et gestion : bases de données Access (SQL vérifié sur SQLite) puis analyse de données avec Python et Pandas.

Z('info-access-1', {
  title: 'Concevoir et créer une base de données', min: 40,
  blocks: [
    B(`Qu'est-ce qu'une base de données ?`,
      hP(`Une <b>base de données</b> est un ensemble de données organisées, stockées ensemble et reliées entre elles : les élèves d'un lycée, les produits et les ventes d'un magasin, les adhérents d'une association. Un <b>SGBD</b> (système de gestion de bases de données) comme <b>Microsoft Access</b> permet de les créer, de les modifier et de les interroger.`,
        `Pourquoi pas un simple tableau Excel ? Une base évite les <b>répétitions</b> (le nom du client n'est écrit qu'une fois), garde les données <b>cohérentes</b> et permet de poser des <b>questions</b> compliquées (les requêtes) très rapidement.`),
      'idea', 'قاعدة البيانات كيما مكتبة منظّمة: كل حاجة في بلاصتها، وتنجم تلقى أي معلومة في ثواني.'),
    B(`Découvrir la fenêtre d'Access`,
      hP(`Pour commencer : <b>Fichier → Nouveau → Base de données vide</b>, on donne un nom et un dossier, puis on clique sur <b>Créer</b>. Access ouvre tout de suite une table vide, <b>Table1</b>.`) + figReal() +
      hT(['Zone de l\'écran', 'À quoi elle sert'], [
        ['<b>Ruban</b> (onglets Fichier, Accueil, Créer, Données externes, Outils de base de données, Aide)', 'toutes les commandes, rangées par onglets. Des onglets en plus (<i>Champs</i>, <i>Table</i>, <i>Création</i>…) apparaissent selon l\'objet ouvert.'],
        ['<b>Volet de navigation</b> (à gauche)', 'la liste des objets de la base : tables, requêtes, formulaires, états. Double-clic = ouvrir ; clic droit = renommer, supprimer…'],
        ['<b>Zone de travail</b>', 'l\'objet ouvert, ici la table en Mode Feuille de données. Chaque objet ouvert a son onglet.'],
        ['<b>Barre d\'état</b> (en bas)', 'le mode en cours (Feuille de données, Création, SQL) et la navigation entre enregistrements.'],
      ]) + hP(`Un objet s'affiche selon un <b>mode</b> : <b>Mode Feuille de données</b> (on voit et on saisit les données) ou <b>Mode Création</b> (on décrit la structure). Le bouton <b>Affichage</b>, en haut à gauche du ruban, permet de passer de l'un à l'autre.`),
      'trick', 'الruban فوق (الأوامر)، الvolet de navigation على اليسار (قائمة الجداول والrequêtes)، والوسط هو الخدمة. وزر Affichage يبدّل بين شوفة الداتا وشوفة التصميم.'),
    B(`Table, champ, enregistrement`,
      hP(`Une base est faite de <b>tables</b>. Chaque table décrit <b>un seul type d'objet</b> (les élèves, les classes, les produits). Elle ressemble à un tableau :`) +
      hUL(`une <b>colonne</b> est un <b>champ</b> (une propriété : Nom, DateNaissance) ;`, `une <b>ligne</b> est un <b>enregistrement</b> (un élève précis) ;`, `chaque champ a un <b>type</b> (texte, nombre, date…).`) +
      hTR(['IdEleve', 'Nom', 'Prenom', 'DateNaissance', 'IdClasse'], [['1', 'Trabelsi', 'Aya', '12/03/2008', '1'], ['2', 'Gharbi', 'Sami', '05/11/2007', '1'], ['3', 'Ben Salah', 'Nour', '21/07/2008', '2']]),
      'trick', 'الtable = جدول، الchamp = عمود، الenregistrement = سطر. جدول واحد لكل نوع من الأشياء (تلاميذ، أقسام...).'),
    B(`Les types de champs`,
      hT(['Type Access', 'Pour quoi faire', 'Exemple'], [
        ['Texte court', 'noms, adresses (255 caractères maximum)', 'Sami'],
        ['Texte long', 'longs commentaires', 'remarques du professeur'],
        ['Numérique', 'entiers ou réels (taille à choisir)', '15 ; 13,5'],
        ['Date/Heure', 'dates', '21/07/2008'],
        ['Monétaire', 'montants en dinars', '120,500'],
        ['Oui/Non', 'booléen', 'Délégué : Oui'],
        ['NuméroAuto', 'numéro unique donné par Access', '1, 2, 3…'],
      ]) +
      hP(`Pour chaque champ, on peut aussi régler des <b>propriétés</b> : taille, format, valeur par défaut, champ <b>obligatoire</b>, règle de validation (par exemple « &gt;= 0 et &lt;= 20 » pour une note).`),
      'warn', 'اختار النوع بدقّة: الهاتف نص (موش عدد، ما نحسبوش بيه)، والمعدّل عدد، والتاريخ Date/Heure.'),
    B(`La clé primaire`,
      hP(`Pour identifier un enregistrement <b>sans ambiguïté</b>, chaque table possède une <b>clé primaire</b> : un champ (ou un groupe de champs) dont la valeur est <b>unique</b> et <b>jamais vide</b>. Deux élèves peuvent avoir le même nom ; ils n'ont jamais le même numéro.`) +
      hUL(`On choisit souvent un champ <b>NuméroAuto</b> (IdEleve) : Access le remplit tout seul.`, `Une clé peut être formée de <b>plusieurs champs</b> (clé composée), par exemple (IdEleve, IdMatiere) dans une table de notes.`, `Access refuse d'enregistrer deux lignes de même clé.`),
      'idea', 'الclé primaire كيما رقم بطاقة التعريف: وحيد لكل شخص. حتى كان جوج تلاميذ عندهم نفس الإسم، النمرة تفرّق بيناتهم.'),
    B(`Relier les tables : clé étrangère et relation 1-n`,
      hP(`Les informations d'une classe (son libellé) ne doivent pas être recopiées dans chaque ligne d'élève. On crée deux tables et on les <b>relie</b> : la table <b>Eleves</b> contient le champ <b>IdClasse</b>, qui renvoie à la clé primaire de la table <b>Classes</b>. Ce champ s'appelle une <b>clé étrangère</b>.`) +
      hTR(['Classes (côté « un »)', '', 'Eleves (côté « plusieurs »)'], [['IdClasse (clé primaire)', '1 ←——— n', 'IdEleve (clé primaire)'], ['Libelle', '', 'Nom'], ['', '', 'IdClasse (clé étrangère)']]) +
      hP(`C'est une relation <b>un à plusieurs</b> (1-n) : une classe contient plusieurs élèves, mais un élève n'appartient qu'à une classe. La clé étrangère se place toujours du côté du <b>« plusieurs »</b>.`) +
      hP(`Pour une relation <b>plusieurs à plusieurs</b> (un élève suit plusieurs matières, une matière est suivie par plusieurs élèves), on crée une <b>table intermédiaire</b> (Notes) avec deux clés étrangères.`),
      'trick', 'قاعدة|: في علاقة واحد-لبرشا (1-n)، الclé étrangère تتحط في جهة الـ n (التلميذ)، وتشير للclé primaire متاع الجهة الأخرى (القسم).'),
    B(`L'intégrité référentielle`,
      hP(`L'<b>intégrité référentielle</b> est une règle qu'on active sur une relation : Access <b>interdit</b> d'enregistrer une valeur de clé étrangère qui n'existe pas dans la table liée. Impossible d'inscrire un élève dans la classe 99 si cette classe n'existe pas, ni de supprimer une classe qui a encore des élèves.`) +
      hUL(`<b>Mettre à jour en cascade</b> : si on change la clé d'une classe, elle change dans tous ses élèves.`, `<b>Supprimer en cascade</b> : si on supprime une classe, tous ses élèves sont supprimés (à utiliser avec prudence).`) +
      hP(`Les relations se définissent dans <b>Outils de base de données → Relations</b>.`),
      'warn', 'فعّل دايما الintégrité référentielle. بلاها، تنجم تلقى تلميذ في قسم ما موجودش، وتخرب البيانات.'),
    B(`Pas à pas : créer une table (Create)`,
      hOL(`<b>Créer → Table</b> : une nouvelle table apparaît en Mode Feuille de données. Son premier champ, <b>N°</b> (type NuméroAuto), est la <b>clé primaire</b> : Access la numérote tout seul.`,
        `<b>Ajouter un champ</b> : cliquer sur <b>« Cliquer pour ajouter »</b> et choisir un type (Texte court, Nombre, Monétaire, Date et heure, Oui/Non), ou utiliser les boutons de type de l'onglet <b>Champs</b>. Taper le nom du champ, puis Entrée.`,
        `<b>Régler la structure</b> : <b>Affichage → Mode Création</b>. On peut renommer le champ « N° » en <code>IdEleve</code>, vérifier chaque <b>type</b>, fixer la <b>taille</b> d'un texte et mettre « Null interdit » (ou <b>Obligatoire</b>) sur les champs indispensables.`,
        `<b>Clé primaire</b> : sélectionner la ligne de l'identifiant puis cliquer sur <b>Clé primaire</b> (une petite clé apparaît). Elle est déjà posée sur le champ N°.`,
        `<b>Enregistrer</b> : Ctrl + S, donner le nom de la table (<code>Eleves</code>). Le nom apparaît dans le volet de navigation.`,
        `<b>Relier les tables</b> : <b>Outils de base de données → Relations</b>, ajouter les tables, tirer la clé primaire sur la clé étrangère, cocher « Appliquer l'intégrité référentielle ».`) + figTable() + figRelations() +
      hT(['Je veux…', 'Comment faire dans Access', 'En SQL'], [
        ['<b>Créer</b> une table', 'Créer → Table, puis Mode Création', hCode('CREATE TABLE Eleves (…)')],
        ['<b>Ajouter</b> un champ', 'Cliquer pour ajouter (Feuille de données) ou ligne vide (Création)', hCode('ALTER TABLE Eleves ADD COLUMN Email TEXT')],
        ['<b>Supprimer</b> un champ', 'Mode Création : clic droit sur la ligne → Supprimer les lignes (ou onglet Champs → Supprimer)', hCode('ALTER TABLE Eleves DROP COLUMN Email')],
        ['<b>Supprimer</b> une table', 'fermer la table ; volet de navigation : clic droit → Supprimer', hCode('DROP TABLE Eleves')],
      ]) + hP('Attention : supprimer un champ ou une table <b>efface aussi ses données</b>, et Access refuse de supprimer une table encore liée à une autre par une relation (supprimer d\'abord la relation).'),
      'trick', 'الترتيب: الجداول الأول، وبعدها العلاقات. والعلاقة تتعمل بالسحب: من الclé primaire لـ الclé étrangère. وCtrl+S باش تسجّل الجدول.'),
    B(`Erreurs fréquentes de conception`,
      hUL(`<b>Tout dans une seule table</b> : le libellé de la classe recopié dans chaque élève. Les répétitions causent des erreurs.`, `Oublier la <b>clé primaire</b> ou prendre un champ qui peut se répéter (le nom).`, `Mettre la clé étrangère du <b>mauvais côté</b> de la relation.`, `Choisir un mauvais type : un numéro de téléphone en Numérique (le 0 du début disparaît).`, `Ne pas activer l'<b>intégrité référentielle</b>.`, `Des types incompatibles entre la clé primaire et la clé étrangère (texte contre nombre).`),
      'warn', 'سؤال لكل جدول: "فما معلومة تتكرر؟" كان إيه، لازم تفصلها في جدول آخر.'),
  ],
  ex: [
    hX('Débutant', hP(`Conçois la table <b>Eleves</b> (identifiant, nom, prénom, date de naissance, classe en texte). Choisis les types, la clé primaire et les champs obligatoires. Écris aussi la commande SQL.`),
`Dans Access (mode Création)
   IdEleve        NuméroAuto      → clé primaire
   Nom            Texte court (50) → obligatoire
   Prenom         Texte court (50) → obligatoire
   DateNaissance  Date/Heure
   Classe         Texte court (10)
Enregistrer la table sous le nom Eleves.`,
`CREATE TABLE Eleves (
   IdEleve COUNTER PRIMARY KEY,
   Nom TEXT(50) NOT NULL,
   Prenom TEXT(50) NOT NULL,
   DateNaissance DATE,
   Classe TEXT(10)
);`,
      { kind: 'sql', setup: '', t1: 'Dans Access', t2: 'En SQL' }),
    hX('Débutant', hP(`Un lycée a des <b>classes</b> et des <b>élèves</b>. Crée les deux tables et la relation un-à-plusieurs qui les relie. Où se place la clé étrangère ?`),
`Tables
   Classes : IdClasse (NuméroAuto, clé primaire), Libelle (Texte court)
   Eleves  : IdEleve (NuméroAuto, clé primaire), Nom (Texte court),
             IdClasse (Numérique entier long) ← clé étrangère
Relation : Outils de base de données → Relations
   tirer Classes.IdClasse sur Eleves.IdClasse
   cocher « Appliquer l'intégrité référentielle »
Une classe contient plusieurs élèves : la clé étrangère est côté Eleves.`,
`CREATE TABLE Classes (
   IdClasse INTEGER PRIMARY KEY,
   Libelle TEXT(30) NOT NULL
);
CREATE TABLE Eleves (
   IdEleve INTEGER PRIMARY KEY,
   Nom TEXT(50) NOT NULL,
   IdClasse INTEGER,
   CONSTRAINT fkClasse FOREIGN KEY (IdClasse) REFERENCES Classes(IdClasse)
);`,
      { kind: 'sql', setup: '', t1: 'Dans Access', t2: 'En SQL' }),
    hX('Maîtrise', hP(`Un élève suit plusieurs matières et chaque matière est suivie par plusieurs élèves ; on veut enregistrer la <b>note</b> de chaque élève dans chaque matière. Propose les tables et leurs clés.`),
`Relation plusieurs-à-plusieurs → table intermédiaire Notes
   Eleves   : IdEleve (clé primaire), Nom
   Matieres : IdMatiere (clé primaire), Libelle
   Notes    : IdEleve + IdMatiere (clé primaire composée), Note
Notes contient deux clés étrangères : IdEleve → Eleves, IdMatiere → Matieres.
Dans Access : sélectionner les deux champs en mode Création puis « Clé primaire ».`,
`CREATE TABLE Notes (
   IdEleve INTEGER,
   IdMatiere INTEGER,
   Note REAL,
   CONSTRAINT pkNotes PRIMARY KEY (IdEleve, IdMatiere),
   CONSTRAINT fkEleve FOREIGN KEY (IdEleve) REFERENCES Eleves(IdEleve),
   CONSTRAINT fkMatiere FOREIGN KEY (IdMatiere) REFERENCES Matieres(IdMatiere)
);`,
      { kind: 'sql', setup: 'CREATE TABLE Eleves (IdEleve INTEGER PRIMARY KEY, Nom TEXT); CREATE TABLE Matieres (IdMatiere INTEGER PRIMARY KEY, Libelle TEXT);', t1: 'Dans Access', t2: 'En SQL' }),
    hX('Maîtrise', hP(`La table <b>CommandesBrut</b> répète le nom et le téléphone du client dans chaque commande. Sépare-la en deux tables <b>Clients</b> et <b>Commandes</b> sans répétition, puis vérifie qu'il y a bien 2 clients.`),
`Problème : le client « Aya » est recopié dans chaque commande.
Solution :
   1. créer Clients (IdClient clé primaire, Nom, Tel) avec chaque client UNE fois
   2. créer Commandes (IdCommande clé primaire, IdClient clé étrangère, Produit)
   3. remplir Clients avec une requête qui supprime les doublons (DISTINCT)
   4. vérifier le nombre de clients`,
`CREATE TABLE Clients (IdClient INTEGER PRIMARY KEY, Nom TEXT, Tel TEXT);
CREATE TABLE Commandes (IdCommande INTEGER PRIMARY KEY, IdClient INTEGER, Produit TEXT);
INSERT INTO Clients (Nom, Tel) SELECT DISTINCT Client, Tel FROM CommandesBrut;
SELECT COUNT(*) FROM Clients;`,
      { kind: 'sql', setup: "CREATE TABLE CommandesBrut (Id INTEGER, Client TEXT, Tel TEXT, Produit TEXT); INSERT INTO CommandesBrut VALUES (1,'Aya','20111222','Stylo'),(2,'Aya','20111222','Cahier'),(3,'Sami','55333444','Règle'),(4,'Aya','20111222','Gomme');", expect: [[2]], t1: 'Dans Access', t2: 'En SQL' }),
  ],
  fiche: F([`Table = un type d'objet ; champ = colonne ; enregistrement = ligne`, `Types : Texte, Numérique, Date/Heure, Monétaire, Oui/Non, NuméroAuto`, `Clé primaire : unique et jamais vide (souvent NuméroAuto)`, `Relation 1-n : clé étrangère du côté « plusieurs »`, `Relation n-n : table intermédiaire avec deux clés étrangères`, `Intégrité référentielle : interdit les valeurs de clé étrangère inexistantes`, `Éviter les répétitions : une information = un seul endroit`], `clé étrangère (côté n) → clé primaire (côté 1)`, [`Tout dans une seule table`, `Clé étrangère du mauvais côté`, `Numéro de téléphone en Numérique`, `Oublier l'intégrité référentielle`]),
});

Z('info-access-2', {
  title: 'Les requêtes de sélection', min: 45,
  blocks: [
    B(`Interroger la base`,
      hP(`Une <b>requête de sélection</b> pose une question à la base : « quels élèves ont plus de 10 ? », « quelle est la moyenne de chaque classe ? ». Elle <b>ne modifie rien</b> : elle affiche seulement le résultat sous forme de tableau.`,
        `Dans Access, on construit une requête de deux façons équivalentes : le <b>mode Création</b> (grille où l'on choisit tables, champs et critères) et le <b>mode SQL</b> (le langage textuel). Les deux se transforment l'un en l'autre : <b>Création → Mode SQL</b>.`) +
      hP(`Pour les exemples de ce chapitre, on utilise ces deux tables :`) +
      hTR(['Classes', 'IdClasse', 'Libelle'], [['', '1', '4 Eco 1'], ['', '2', '4 Eco 2']]) +
      hTR(['Eleves', 'IdEleve', 'Nom', 'IdClasse', 'Moyenne'], [['', '1', 'Aya', '1', '15,5'], ['', '2', 'Sami', '1', '9'], ['', '3', 'Nour', '2', '17'], ['', '4', 'Karim', '2', '12,5'], ['', '5', 'Lina', '1', '13']]),
      'idea', 'الrequête سؤال تسألو للقاعدة، وهي تجاوبك بجدول. ما تبدّل شي، تفرّجك برك.'),
    B(`SELECT … FROM : choisir des colonnes`,
      hP(`<b>SELECT</b> liste les champs à afficher, <b>FROM</b> indique la table. <code>*</code> signifie « tous les champs ».`) +
      hC(`SELECT Nom, Moyenne
FROM Eleves;

SELECT *
FROM Eleves;`) +
      hP(`Dans la grille de création : on ajoute la table, on double-clique sur les champs à afficher.`) + figQuery() + figSql(),
      'trick', 'SELECT = شنوة نحب نشوف (الأعمدة). FROM = من أي جدول. والنجمة * معناها الكل.'),
    B(`WHERE : filtrer les lignes`,
      hP(`<b>WHERE</b> garde seulement les lignes qui vérifient une condition (ligne « Critères » de la grille).`) +
      hT(['Condition', 'Exemple'], [
        ['Comparaison : <code>=  &lt;&gt;  &gt;  &lt;  &gt;=  &lt;=</code>', '<code>WHERE Moyenne &gt;= 10</code>'],
        ['Texte (entre apostrophes)', '<code>WHERE Nom = \'Aya\'</code>'],
        ['Intervalle : <code>BETWEEN … AND …</code>', '<code>WHERE Moyenne BETWEEN 12 AND 15</code>'],
        ['Liste : <code>IN (…)</code>', '<code>WHERE IdClasse IN (1, 3)</code>'],
        ['Plusieurs conditions : <code>AND</code>, <code>OR</code>, <code>NOT</code>', '<code>WHERE IdClasse = 1 AND Moyenne &gt; 10</code>'],
        ['Motif de texte : <code>LIKE</code> (dans Access : <code>*</code> remplace plusieurs caractères)', '<code>WHERE Nom LIKE \'A*\'</code>'],
      ]) +
      hC(`SELECT Nom, Moyenne
FROM Eleves
WHERE Moyenne >= 10 AND IdClasse = 1;`),
      'warn', 'النصوص بين apostrophes (\'Aya\')، والأعداد بلا شي. وفي Access النجمة * مع LIKE، وفي SQL القياسي علامة %.'),
    B(`ORDER BY, DISTINCT et champs calculés`,
      hUL(`<b>ORDER BY champ [ASC | DESC]</b> trie le résultat (<b>ASC</b> croissant par défaut, <b>DESC</b> décroissant).`, `<b>DISTINCT</b> supprime les lignes en double : <code>SELECT DISTINCT IdClasse FROM Eleves</code>.`, `Un <b>champ calculé</b> est le résultat d'une expression, qu'on nomme avec <b>AS</b>.`) +
      hC(`SELECT Nom, Moyenne * 5 AS Sur100
FROM Eleves
ORDER BY Moyenne DESC;`) +
      hP(`Ici <code>Sur100</code> n'existe pas dans la table : il est calculé à la volée. Il s'ajoute dans la grille en écrivant <code>Sur100: [Moyenne]*5</code> dans une colonne vide.`),
      'trick', 'AS يعطي إسم للعمود المحسوب. ORDER BY ... DESC يرتّب من الأكبر للأصغر.'),
    B(`Fonctions d'agrégation`,
      hP(`Elles résument plusieurs lignes en <b>une seule valeur</b>.`) +
      hT(['Fonction', 'Rôle'], [['<code>COUNT(*)</code>', 'nombre de lignes'], ['<code>SUM(champ)</code>', 'somme'], ['<code>AVG(champ)</code>', 'moyenne'], ['<code>MIN(champ)</code> / <code>MAX(champ)</code>', 'plus petite / plus grande valeur']]) +
      hC(`SELECT COUNT(*) AS Effectif, AVG(Moyenne) AS MoyenneGenerale
FROM Eleves;`) +
      hP(`Résultat avec nos données : Effectif = 5, MoyenneGenerale = 13,4. Dans la grille, on affiche la ligne <b>Opération</b> avec le bouton <b>Totaux (Σ)</b>.`),
      'idea', 'agrégation معناها "نلخّص برشا سطور في قيمة وحدة": قدّاش من عدد؟ شنوة المعدّل؟ شنوة الأكبر؟'),
    B(`GROUP BY et HAVING`,
      hP(`<b>GROUP BY</b> forme des <b>groupes</b> de lignes qui ont la même valeur, puis calcule les agrégats <b>pour chaque groupe</b>. <b>HAVING</b> filtre les <b>groupes</b> (alors que WHERE filtre les lignes avant le regroupement).`) +
      hC(`SELECT IdClasse, COUNT(*) AS Effectif, AVG(Moyenne) AS MoyenneClasse
FROM Eleves
GROUP BY IdClasse
HAVING AVG(Moyenne) > 13;`) +
      hP(`Règle : tout champ du SELECT doit être soit dans le <b>GROUP BY</b>, soit dans une <b>fonction d'agrégation</b>.`),
      'warn', 'WHERE يصفّي السطور قبل التجميع. HAVING يصفّي المجموعات بعد التجميع، ويستعمل الagrégats.'),
    B(`Jointure : utiliser plusieurs tables`,
      hP(`Pour afficher le <b>libellé</b> de la classe au lieu de son numéro, on <b>joint</b> les deux tables sur la clé primaire et la clé étrangère : <b>INNER JOIN … ON</b>. Dans la fenêtre de requête, il suffit d'ajouter les deux tables : la relation déjà créée dessine la jointure.`) +
      hC(`SELECT Eleves.Nom, Classes.Libelle
FROM Classes INNER JOIN Eleves
     ON Classes.IdClasse = Eleves.IdClasse
ORDER BY Classes.Libelle;`) +
      hP(`Quand deux tables ont un champ du même nom, on le préfixe par la table : <code>Classes.IdClasse</code>.`),
      'trick', 'INNER JOIN ... ON الجدول1.clé = الجدول2.clé. نربطو الجدولين بالclé primaire والclé étrangère.'),
    B(`Erreurs fréquentes`,
      hUL(`Oublier les <b>apostrophes</b> autour d'un texte, ou en mettre autour d'un nombre.`, `Mélanger <b>WHERE</b> et <b>HAVING</b>.`, `Un champ non agrégé du SELECT absent du <b>GROUP BY</b>.`, `Oublier la condition <b>ON</b> d'une jointure : on obtient toutes les combinaisons de lignes.`, `Utiliser <code>=</code> avec <code>NULL</code> : on écrit <code>IS NULL</code>.`, `Oublier le point-virgule de fin (Access le tolère, mais les examens l'attendent).`),
      'warn', 'كان الrequête تعطيك نتيجة غريبة (عدد كبير بزاف)، غالبا نسيت ON في الjointure.'),
  ],
  ex: (function () {
    const setup = "CREATE TABLE Classes (IdClasse INTEGER PRIMARY KEY, Libelle TEXT); CREATE TABLE Eleves (IdEleve INTEGER PRIMARY KEY, Nom TEXT, IdClasse INTEGER, Moyenne REAL); INSERT INTO Classes VALUES (1,'4 Eco 1'),(2,'4 Eco 2'); INSERT INTO Eleves VALUES (1,'Aya',1,15.5),(2,'Sami',1,9.0),(3,'Nour',2,17.0),(4,'Karim',2,12.5),(5,'Lina',1,13.0);";
    const o = (expect) => ({ kind: 'sql', setup, expect, t1: 'Dans Access', t2: 'En SQL' });
    return [
      hX('Débutant', hP(`Avec les tables <b>Classes</b> et <b>Eleves</b> (voir le cours), affiche le nom et la moyenne des élèves dont la moyenne est au moins 10, du meilleur au moins bon.`),
`Mode Création
   Table : Eleves
   Champs : Nom, Moyenne
   Critères sur Moyenne : >=10
   Tri sur Moyenne : Décroissant`,
`SELECT Nom, Moyenne
FROM Eleves
WHERE Moyenne >= 10
ORDER BY Moyenne DESC;`, o([['Nour', 17.0], ['Aya', 15.5], ['Lina', 13.0], ['Karim', 12.5]])),
      hX('Débutant', hP(`Affiche le nom de chaque élève et sa moyenne ramenée sur 100 (moyenne × 5) dans une colonne nommée <b>Sur100</b>, dans l'ordre des numéros d'élève.`),
`Mode Création
   Table : Eleves
   Champs : IdEleve (décocher « Afficher »), Nom
   Nouveau champ calculé : Sur100: [Moyenne]*5
   Tri sur IdEleve : Croissant`,
`SELECT Nom, Moyenne * 5 AS Sur100
FROM Eleves
ORDER BY IdEleve;`, o([['Aya', 77.5], ['Sami', 45.0], ['Nour', 85.0], ['Karim', 62.5], ['Lina', 65.0]])),
      hX('Maîtrise', hP(`Affiche en une seule ligne l'<b>effectif</b> total et la <b>moyenne générale</b> de tous les élèves.`),
`Mode Création
   Table : Eleves
   Cliquer sur Totaux (Σ)
   Champ : IdEleve → Opération : Compte (nom : Effectif)
   Champ : Moyenne → Opération : Moyenne (nom : MoyenneGenerale)`,
`SELECT COUNT(*) AS Effectif, AVG(Moyenne) AS MoyenneGenerale
FROM Eleves;`, o([[5, 13.4]])),
      hX('Maîtrise', hP(`Pour chaque classe (afficher son libellé), donne l'effectif et la moyenne, mais seulement pour les classes dont la moyenne est supérieure à 13.`),
`Mode Création
   Tables : Classes et Eleves (la relation dessine la jointure)
   Champs : Classes.Libelle (Regroupement), Eleves.IdEleve (Compte → Effectif),
            Eleves.Moyenne (Moyenne → MoyenneClasse)
   Critère sur MoyenneClasse : >13`,
`SELECT Classes.Libelle, COUNT(*) AS Effectif, AVG(Eleves.Moyenne) AS MoyenneClasse
FROM Classes INNER JOIN Eleves
     ON Classes.IdClasse = Eleves.IdClasse
GROUP BY Classes.Libelle
HAVING AVG(Eleves.Moyenne) > 13;`, o([['4 Eco 2', 2, 14.75]])),
    ];
  })(),
  fiche: F([`SELECT champs FROM table WHERE condition ORDER BY champ`, `WHERE : =, <>, <, >, BETWEEN, IN, LIKE, AND, OR, NOT`, `Texte entre apostrophes ; NULL se teste avec IS NULL`, `Champ calculé : expression AS nom`, `Agrégats : COUNT, SUM, AVG, MIN, MAX`, `GROUP BY forme des groupes ; HAVING filtre les groupes`, `Jointure : INNER JOIN … ON clé primaire = clé étrangère`], `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY …`, [`Apostrophes oubliées`, `WHERE au lieu de HAVING`, `Champ non agrégé absent du GROUP BY`, `Jointure sans ON`]),
});

Z('info-access-3', {
  title: 'Requêtes action et importation', min: 40,
  blocks: [
    B(`Requêtes de sélection et requêtes action`,
      hP(`Une requête de <b>sélection</b> affiche des données sans rien changer. Une requête <b>action</b> <b>modifie</b> la base : elle ajoute, change ou supprime des enregistrements, ou crée une table.`) +
      hT(['But', 'Requête', 'Commande SQL'], [['Ajouter des lignes', 'Ajout', '<code>INSERT INTO</code>'], ['Modifier des valeurs', 'Mise à jour', '<code>UPDATE … SET</code>'], ['Supprimer des lignes', 'Suppression', '<code>DELETE FROM</code>'], ['Créer une table à partir d\'une sélection', 'Création de table', '<code>SELECT … INTO</code>']]) +
      hP(`Les exemples de ce chapitre utilisent une table <b>Produits</b> (IdProduit, Nom, Prix, Stock, Categorie).`),
      'warn', 'خطر: الrequête action تبدّل البيانات بصفة نهائية. اعمل نسخة احتياطية (backup) قبل ما تلزمها.'),
    B(`Les quatre opérations sur les données : lire, insérer, modifier, supprimer`,
      hP(`Quelle que soit la base, on fait toujours les <b>mêmes quatre choses</b> avec les données. Dans Access, on peut les faire <b>à la main</b> dans la feuille de données, ou avec une <b>requête SQL</b>.`) +
      hT(['Opération', 'À la main (feuille de données)', 'En SQL'], [
        ['<b>Créer</b> (la table)', 'Créer → Table, puis Mode Création', '<code>CREATE TABLE …</code>'],
        ['<b>Insérer</b>', 'écrire dans la dernière ligne vide <b>(Nouv.)</b>, marquée <b>*</b>', '<code>INSERT INTO … VALUES …</code>'],
        ['<b>Lire</b>', 'ouvrir la table (double-clic) ; trier, filtrer ; ou requête de sélection', '<code>SELECT … FROM … WHERE …</code>'],
        ['<b>Modifier</b>', 'cliquer dans la cellule et changer la valeur', '<code>UPDATE … SET … WHERE …</code>'],
        ['<b>Supprimer</b> (des lignes)', 'sélectionner la ligne, touche Suppr', '<code>DELETE FROM … WHERE …</code>'],
        ['<b>Supprimer</b> (la table)', 'volet de navigation : clic droit → Supprimer', '<code>DROP TABLE …</code>'],
      ]) +
      hP('<b>Pas à pas dans Access :</b>') +
      hOL('<b>Insérer</b> : double-clic sur la table dans le volet de navigation, cliquer dans la ligne <b>(Nouv.)</b>, saisir la valeur, <b>Tab</b> pour passer au champ suivant. L\'enregistrement est sauvegardé dès qu\'on change de ligne.', '<b>Modifier</b> : cliquer dans la cellule, taper la nouvelle valeur, Entrée. <b>Échap</b> annule la saisie en cours.', '<b>Supprimer une ligne</b> : cliquer sur le <b>carré gris à gauche de la ligne</b> (sélecteur d\'enregistrement), puis <b>Accueil → Supprimer ▾ → Supprimer l\'enregistrement</b> (ou la touche Suppr) et confirmer par Oui. <b>Il n\'y a pas d\'annulation.</b>', '<b>Lire / chercher</b> : <b>Accueil → Trier</b> et <b>Filtre</b> pour l\'affichage ; pour une vraie question, <b>Créer → Création de requête</b>, ajouter la table puis <b>Fermer</b>, double-clic sur les champs, <b>Exécuter</b>.', '<b>Requêtes action</b> : dans l\'onglet <b>Création de requête</b>, choisir <b>Ajout</b>, <b>Mise à jour</b> ou <b>Suppression</b>, écrire les critères, puis <b>Exécuter</b>.') + figSheet() +
      hP(`<b>Créer, remplir, lire et supprimer</b> une table complète en SQL :`) +
      hQ(`CREATE TABLE Matieres (
   IdMatiere INTEGER PRIMARY KEY,
   Libelle TEXT NOT NULL,
   Coefficient INTEGER
);
INSERT INTO Matieres (IdMatiere, Libelle, Coefficient) VALUES (1, 'Informatique', 2);
INSERT INTO Matieres (IdMatiere, Libelle, Coefficient) VALUES (2, 'Economie', 3);
SELECT Libelle FROM Matieres ORDER BY Coefficient DESC;
DROP TABLE Matieres;`, '', [['Economie'], ['Informatique']]) +
      hP(`Les quatre opérations en SQL sur la table <b>Eleves</b> (IdEleve, Nom, IdClasse, Moyenne) :`) +
      hQ(`INSERT INTO Eleves (IdEleve, Nom, IdClasse, Moyenne)
VALUES (6, 'Mariem', 2, 14);

UPDATE Eleves
SET IdClasse = 2
WHERE Nom = 'Sami';

SELECT Nom, Moyenne
FROM Eleves
WHERE IdClasse = 2
ORDER BY Nom;`, ACC_T, [['Karim', 12.5], ['Mariem', 14.0], ['Nour', 17.0], ['Sami', 9.0]]) +
      hQ(`DELETE FROM Eleves
WHERE IdEleve = 6;
SELECT COUNT(*) FROM Eleves;`, ACC_T + " INSERT INTO Eleves VALUES (6,'Mariem',2,14);", [[5]]) +
      hP(`Le premier groupe <b>insère</b> Mariem, <b>modifie</b> la classe de Sami, puis <b>lit</b> la classe 2 : on obtient Karim, Mariem, Nour et Sami. Le dernier <b>supprime</b> Mariem : il reste 5 élèves.`),
      'idea', 'أربع عمليات تلقاهم في كل قاعدة بيانات: نقرا (Lire/SELECT)، نزيد (Insérer/INSERT)، نبدّل (Modifier/UPDATE)، نمسح (Supprimer/DELETE). في Access تنجم تعملهم بيدك في الجدول، ولا بـ SQL.'),
    B(`INSERT INTO : ajouter`,
      hC(`INSERT INTO Produits (IdProduit, Nom, Prix, Stock, Categorie)
VALUES (4, 'Cahier', 2.5, 100, 'Papeterie');`) +
      hP(`Les valeurs sont données <b>dans le même ordre</b> que la liste des champs. Un texte est entouré d'apostrophes, un nombre décimal s'écrit avec un <b>point</b>. On peut aussi ajouter plusieurs lignes issues d'une sélection :`) +
      hC(`INSERT INTO Archive (IdProduit, Nom)
SELECT IdProduit, Nom
FROM Produits
WHERE Stock = 0;`),
      'trick', 'الترتيب: الأعمدة ثم VALUES بنفس الترتيب. والنص بين apostrophes، والعدد العشري بنقطة.'),
    B(`UPDATE : modifier`,
      hC(`UPDATE Produits
SET Prix = Prix * 1.1
WHERE Categorie = 'Boisson';`) +
      hP(`Cette requête augmente de 10 % le prix des boissons. <b>Sans WHERE</b>, elle modifierait <b>toutes</b> les lignes ! On peut changer plusieurs champs à la fois : <code>SET Prix = 3, Stock = 0</code>.`) + figUpdate(),
      'warn', 'UPDATE بلا WHERE يبدّل الجدول كامل! راجع دايما الWHERE قبل ما تلزم.'),
    B(`DELETE FROM : supprimer`,
      hC(`DELETE FROM Produits
WHERE Stock = 0;`) +
      hP(`Supprime tous les produits dont le stock est nul. Là aussi, <b>sans WHERE, tout le contenu de la table est supprimé</b>. Avec l'intégrité référentielle, Access refuse de supprimer une ligne encore référencée par une autre table (sauf suppression en cascade).`),
      'warn', 'DELETE بلا WHERE يمسح كل الجدول. وما فماش undo (إلغاء) بعد ما تلزم.'),
    B(`Créer une table à partir d'une sélection`,
      hP(`Dans Access, <code>SELECT … INTO</code> crée une <b>nouvelle table</b> contenant le résultat d'une sélection : utile pour faire une copie, une sauvegarde ou un rapport.`) +
      hC(`SELECT IdProduit, Nom, Prix
INTO ProduitsBoissons
FROM Produits
WHERE Categorie = 'Boisson';`) +
      hP(`Si la table existe déjà, Access la remplace après confirmation.`),
      'idea', 'SELECT ... INTO يخلق جدول جديد من نتيجة. مفيد باش تعمل نسخة احتياطية أو تقرير.'),
    B(`La méthode sûre pour une requête action`,
      hOL(`Écrire d'abord la requête comme une <b>sélection</b> avec la même condition WHERE et vérifier les lignes affichées.`, `Faire une <b>copie de sauvegarde</b> de la base.`, `Transformer en requête action (<b>Création → Mise à jour / Suppression / Ajout</b>) et exécuter avec le bouton <b>Exécuter</b> (point d'exclamation).`, `Access annonce « Vous allez mettre à jour N lignes » : vérifier que N est bien le nombre attendu avant de confirmer.`),
      'trick', 'قاعدة ذهبية|: اختبر الشرط بـ SELECT الأول. كان تعطيك السطور اللي تحب تبدّلهم، بدّلو ب UPDATE ولا DELETE.'),
    B(`Importer des données externes`,
      hP(`On n'a pas besoin de tout retaper : Access peut <b>importer</b> un tableau Excel ou un fichier CSV dans une nouvelle table.`) +
      hOL(`<b>Données externes → Nouvelle source de données → À partir d'un fichier → Excel</b> (ou Fichier texte).`, `Choisir le fichier, puis « <b>Importer les données source dans une nouvelle table</b> ».`, `Cocher « <b>Première ligne contient les en-têtes de colonnes</b> ».`, `Vérifier le <b>type</b> de chaque champ proposé (texte, nombre, date).`, `Choisir la <b>clé primaire</b> (laisser Access en ajouter une ou choisir un champ).`, `Donner un nom à la table et terminer.`) +
      hP(`<b>Importer</b> copie les données dans la base ; <b>lier</b> garde le fichier source et le consulte à chaque ouverture. Avant d'importer, nettoie le fichier : pas de lignes vides, pas de cellules fusionnées, une colonne = un type de donnée.`) + figImport(),
      'warn', 'قبل الاستيراد نظّف الfichier: بلا سطور فارغة، بلا خلايا مدموجة، وعمود واحد = نوع واحد من البيانات.'),
    B(`Erreurs fréquentes`,
      hUL(`<b>UPDATE ou DELETE sans WHERE</b> : toute la table est touchée.`, `Ne pas vérifier avec un SELECT avant d'exécuter.`, `Valeurs d'un INSERT dans un <b>autre ordre</b> que les champs.`, `Décimal écrit avec une virgule dans une requête SQL (il faut un point).`, `Importer sans cocher les en-têtes : la première ligne devient une donnée.`, `Violer l'intégrité référentielle : suppression d'une ligne encore utilisée.`),
      'warn', 'اتّأكد قدّاش من سطر Access باش يبدّل. كان العدد أكبر م اللي تتوقّعو، وقّف (Non) وراجع الWHERE.'),
  ],
  ex: (function () {
    const mk = (setup, expect) => ({ kind: 'sql', setup, expect, t1: 'Dans Access', t2: 'En SQL' });
    const base = "CREATE TABLE Produits (IdProduit INTEGER PRIMARY KEY, Nom TEXT, Prix REAL, Stock INTEGER, Categorie TEXT); INSERT INTO Produits VALUES (1,'Jus',2.0,50,'Boisson'),(2,'Eau',1.0,200,'Boisson'),(3,'Stylo',1.5,0,'Papeterie');";
    return [
      hX('Débutant', hP(`Ajoute à la table <b>Produits</b> le produit n° 4 « Cahier », prix 2,5 DT, stock 100, catégorie « Papeterie ». Vérifie qu'il y a maintenant 4 produits.`),
`Création → Ajout
   Table de destination : Produits
   Ligne « Valeur » : 4, 'Cahier', 2.5, 100, 'Papeterie'
   Exécuter (!) puis ouvrir la table pour vérifier`,
`INSERT INTO Produits (IdProduit, Nom, Prix, Stock, Categorie)
VALUES (4, 'Cahier', 2.5, 100, 'Papeterie');
SELECT COUNT(*) FROM Produits;`, mk(base, [[4]])),
      hX('Débutant', hP(`Augmente de 10 % le prix de tous les produits de la catégorie « Boisson ». Affiche ensuite les noms et les prix arrondis à deux décimales, dans l'ordre des numéros.`),
`1. Vérifier avec une sélection : WHERE Categorie = 'Boisson'
2. Création → Mise à jour : champ Prix, « Mise à jour » : [Prix]*1.1
   Critère sur Categorie : 'Boisson'
3. Exécuter (Access indique le nombre de lignes concernées : 2)`,
`UPDATE Produits
SET Prix = Prix * 1.1
WHERE Categorie = 'Boisson';
SELECT Nom, ROUND(Prix, 2) FROM Produits ORDER BY IdProduit;`, mk(base, [['Jus', 2.2], ['Eau', 1.1], ['Stylo', 1.5]])),
      hX('Maîtrise', hP(`Supprime les produits dont le stock est nul. Affiche ensuite la liste des noms restants.`),
`1. Sélection d'abord : WHERE Stock = 0 (un seul produit : Stylo)
2. Création → Suppression, critère sur Stock : 0
3. Exécuter et confirmer la suppression d'1 ligne`,
`DELETE FROM Produits
WHERE Stock = 0;
SELECT Nom FROM Produits ORDER BY IdProduit;`, mk(base, [['Jus'], ['Eau']])),
      hX('Maîtrise', hP(`Archive les produits dont le stock est nul : copie leur numéro et leur nom dans la table <b>Archive</b>, puis supprime-les de <b>Produits</b>. Vérifie que l'archive contient bien 1 produit.`),
`Deux requêtes à exécuter dans cet ordre
   1. Requête Ajout : de Produits (critère Stock = 0) vers Archive
   2. Requête Suppression : sur Produits (critère Stock = 0)
Si on inverse l'ordre, l'archive reste vide !
Vérifier : ouvrir la table Archive.`,
`INSERT INTO Archive (IdProduit, Nom)
SELECT IdProduit, Nom
FROM Produits
WHERE Stock = 0;
DELETE FROM Produits
WHERE Stock = 0;
SELECT COUNT(*) FROM Archive;`, mk(base + ' CREATE TABLE Archive (IdProduit INTEGER, Nom TEXT);', [[1]])),
    ];
  })(),
  fiche: F([`Actions : INSERT INTO (ajout), UPDATE … SET (modification), DELETE FROM (suppression), SELECT … INTO (nouvelle table)`, `INSERT : valeurs dans l'ordre des champs ; texte entre apostrophes ; décimal avec un point`, `UPDATE et DELETE : toujours un WHERE`, `Méthode : sélection pour vérifier, sauvegarde, puis action`, `Importer : Données externes → Excel/Texte, en-têtes, types, clé primaire`, `Importer copie les données ; lier les garde dans le fichier source`], `UPDATE table SET champ = valeur WHERE condition`, [`UPDATE ou DELETE sans WHERE`, `Pas de vérification préalable`, `Virgule décimale dans le SQL`, `Ordre de l'archivage inversé`]),
});

Z('info-export', {
  title: 'Exporter les données d\'Access (CSV, Excel)', min: 35,
  blocks: [
    B(`Pourquoi exporter ?`,
      hP(`Access est excellent pour <b>stocker</b> et <b>interroger</b> les données, mais pour les <b>analyser</b> et en faire des graphiques, on utilise Python et Pandas. Il faut donc faire passer les données d'Access vers un fichier que Python sait lire : un fichier <b>CSV</b> ou <b>Excel</b>.`) +
      hOL(`Dans Access, on prépare le résultat voulu avec une <b>requête</b> (sélection, calculs, jointures).`, `On <b>exporte</b> cette requête (ou la table) vers un fichier.`, `Dans Python, on <b>lit</b> le fichier avec Pandas.`),
      'idea', 'Access يخزّن، Python يحلّل. الexport هو الجسر بيناتهم.'),
    B(`CSV ou Excel ?`,
      hT(['', 'CSV', 'Excel (.xlsx)'], [
        ['Contenu', 'texte brut, une ligne par enregistrement', 'classeur avec mise en forme, formules, plusieurs feuilles'],
        ['Taille', 'léger', 'plus lourd'],
        ['Lecture avec Python', '<code>pd.read_csv()</code>', '<code>pd.read_excel()</code> (module <code>openpyxl</code> nécessaire)'],
        ['Recommandé pour l\'analyse', '<b>Oui</b> (simple et universel)', 'si les données sont déjà en Excel'],
      ]),
      'trick', 'للتحليل في Python اختار CSV: خفيف وبسيط وكل البرامج تفهمو.'),
    B(`Exporter depuis Access`,
      hOL(`Dans le volet de gauche, <b>sélectionner la table ou la requête</b> à exporter.`, `<b>Données externes → Exporter → Fichier texte</b> (pour un CSV) ou <b>Excel</b>.`, `Choisir le nom et le dossier du fichier ; cocher « <b>Exporter les données avec la mise en forme et la disposition</b> » seulement si on veut une copie formatée (pour l'analyse, laisser décoché).`, `Pour un fichier texte : choisir <b>Délimité</b>, le séparateur <b>point-virgule (;)</b>, cocher « <b>Inclure les noms de champs sur la première ligne</b> » et choisir l'encodage <b>Unicode (UTF-8)</b>.`, `Terminer, puis ouvrir le fichier avec le Bloc-notes pour <b>vérifier</b> son contenu.`),
      'warn', 'ما تنساش الجوج: "Inclure les noms de champs" (باش يكون عندك عناوين الأعمدة) وUTF-8 (باش الحروف العربية والفرنسية تتقرا مليح).'),
    B(`Anatomie d'un fichier CSV`,
      hP(`Un CSV (<i>Comma-Separated Values</i>) est un fichier texte : la première ligne contient les <b>noms des colonnes</b>, chaque ligne suivante un enregistrement, et un <b>séparateur</b> sépare les valeurs. Dans un Windows configuré en français, Access utilise le <b>point-virgule</b>, car la virgule sert déjà de séparateur décimal.`) +
      hC(`Produit;Ville;Prix;Quantite
Stylo;Tunis;1,5;100
Cahier;Sfax;2,25;40
Règle;Tunis;1,75;60`) +
      hP(`Trois pièges à connaître : le <b>séparateur</b> (; ou ,), le <b>séparateur décimal</b> (1,5 avec virgule ou 1.5 avec point) et l'<b>encodage</b> (UTF-8 pour garder les accents).`),
      'idea', 'تلاثة حاجات لازم تعرفهم على الCSV: الseparateur (; ولا ,)، والفاصلة العشرية (1,5 ولا 1.5)، والencodage (UTF-8).'),
    B(`Lire le CSV avec Python`,
      hD(`// Démarche
// 1. ouvrir le fichier
// 2. lire la première ligne (noms des colonnes)
// 3. lire les lignes suivantes, séparer les valeurs`, `import pandas as pd

df = pd.read_csv("ventes.csv", sep=";", decimal=",", encoding="utf-8")
print(df.head())
print(df.shape)
print(df.dtypes)

# sans Pandas : le module csv
import csv
f = open("ventes.csv", encoding="utf-8")
lecteur = csv.reader(f, delimiter=";")
for ligne in lecteur:
    print(ligne)
f.close()`, ['Démarche', 'Python']) +
      hP(`Avec Pandas, trois options règlent les pièges : <code>sep=";"</code> (séparateur), <code>decimal=","</code> (virgule décimale) et <code>encoding</code>.`),
      'trick', 'read_csv بـ sep=";" وdecimal="," يحلّ أغلب المشاكل مع Access.'),
    B(`Vérifier l'importation`,
      hP(`Après lecture, on contrôle toujours que tout s'est bien passé :`) +
      hUL(`<code>df.head()</code> : les premières lignes ressemblent au fichier ?`, `<code>df.shape</code> : le nombre de lignes et de colonnes est celui attendu ?`, `<code>df.columns</code> : les noms de colonnes sont corrects (pas de <code>Produit;Ville;Prix</code> collé dans une seule colonne) ?`, `<code>df.dtypes</code> : les prix sont-ils des nombres (<code>float64</code>) et non du texte (<code>object</code>) ?`),
      'warn', 'كان كل شي في عمود واحد، الseparateur غالط. وكان الأرقام نص (object)، الفاصلة العشرية غالطة.'),
    B(`Exporter depuis Python vers Excel`,
      hP(`Le chemin inverse existe aussi : après un calcul avec Pandas, on peut enregistrer le résultat dans un CSV que s'ouvre bien dans Excel et Access.`) +
      hC(`df.to_csv("resultat.csv", sep=";", decimal=",", index=False, encoding="utf-8-sig")`) +
      hP(`<code>index=False</code> évite d'ajouter une colonne de numéros ; <code>utf-8-sig</code> aide Excel à reconnaître l'encodage.`),
      'trick', 'index=False باش ما يزيدش عمود أرقام زايد، وutf-8-sig باش Excel يفهم الحروف.'),
    B(`Erreurs fréquentes`,
      hUL(`<b>Mauvais séparateur</b> : tout se retrouve dans une seule colonne.`, `<b>Décimale</b> mal gérée : les prix sont lus comme du texte.`, `<b>Encodage</b> incorrect : « RÃ¨gle » au lieu de « Règle ».`, `Oublier la ligne d'en-têtes à l'export.`, `Exporter la table brute alors qu'une requête aurait préparé les données voulues.`, `Chemin du fichier incorrect : placer le CSV dans le même dossier que le programme.`),
      'warn', 'كان تشوف حروف غريبة كيما Ã¨، الencodage غالط. جرّب encoding="utf-8" ولا "latin-1".'),
  ],
  ex: [
    hX('Débutant', hP(`Écris la fonction <code>lire_noms(fichier)</code> qui lit un CSV (séparateur « ; », première ligne = en-têtes) avec le module <code>csv</code> et retourne la liste des valeurs de la première colonne, sans l'en-tête.`),
`1. Ouvrir le fichier
2. Lire la première ligne (en-têtes) et la mettre de côté
3. Pour chaque ligne suivante, ajouter la première valeur à la liste
4. Fermer le fichier et retourner la liste`,
`import csv

def lire_noms(fichier):
    noms = []
    f = open(fichier, encoding="utf-8")
    lecteur = csv.reader(f, delimiter=";")
    entete = next(lecteur)           # première ligne : en-têtes
    for ligne in lecteur:
        noms.append(ligne[0])
    f.close()
    return noms`,
      { t1: 'Démarche', t2: 'Python', test: `f = open("v.csv", "w", encoding="utf-8")
f.write("Produit;Ville;Prix\\nStylo;Tunis;1,5\\nCahier;Sfax;2,25\\n")
f.close()
assert lire_noms("v.csv") == ["Stylo", "Cahier"]
print("ok")` }),
    hX('Débutant', hP(`Écris la fonction <code>charger(fichier)</code> qui lit un CSV exporté par Access (séparateur « ; », virgule décimale) avec Pandas, et vérifie que la colonne <b>Prix</b> est bien numérique.`),
`1. Lire avec pd.read_csv : sep=";" et decimal=","
2. Contrôler les types avec df.dtypes
3. Retourner le tableau`,
`import pandas as pd

def charger(fichier):
    df = pd.read_csv(fichier, sep=";", decimal=",", encoding="utf-8")
    return df`,
      { t1: 'Démarche', t2: 'Python', test: `f = open("v.csv", "w", encoding="utf-8")
f.write("Produit;Ville;Prix\\nStylo;Tunis;1,5\\nCahier;Sfax;2,25\\n")
f.close()
df = charger("v.csv")
assert df.shape == (2, 3)
assert list(df.columns) == ["Produit", "Ville", "Prix"]
assert df["Prix"].dtype.kind == "f"
assert abs(df["Prix"].sum() - 3.75) < 1e-9
print("ok")` }),
    hX('Maîtrise', hP(`Écris la fonction <code>compter(fichier, colonne)</code> qui retourne un dictionnaire donnant, pour chaque valeur de la colonne indiquée, le nombre de lignes du CSV (par exemple le nombre de ventes par ville). Utilise seulement le module <code>csv</code>.`),
`1. Lire l'en-tête et repérer l'indice de la colonne demandée
2. Créer un dictionnaire vide
3. Pour chaque ligne : valeur ← ligne[indice]
   si la valeur est déjà une clé : l'incrémenter, sinon la créer avec 1
4. Retourner le dictionnaire`,
`import csv

def compter(fichier, colonne):
    f = open(fichier, encoding="utf-8")
    lecteur = csv.reader(f, delimiter=";")
    entete = next(lecteur)
    k = entete.index(colonne)          # position de la colonne
    effectifs = {}
    for ligne in lecteur:
        v = ligne[k]
        if v in effectifs:
            effectifs[v] = effectifs[v] + 1
        else:
            effectifs[v] = 1
    f.close()
    return effectifs`,
      { t1: 'Démarche', t2: 'Python', test: `f = open("v.csv", "w", encoding="utf-8")
f.write("Produit;Ville;Prix\\nStylo;Tunis;1,5\\nCahier;Sfax;2,25\\nRègle;Tunis;1,75\\n")
f.close()
assert compter("v.csv", "Ville") == {"Tunis": 2, "Sfax": 1}
assert compter("v.csv", "Produit") == {"Stylo": 1, "Cahier": 1, "Règle": 1}
print("ok")` }),
    hX('Maîtrise', hP(`Après avoir calculé un tableau avec Pandas, enregistre-le dans un CSV lisible par Excel en français (séparateur « ; », virgule décimale, sans la colonne d'index), puis relis-le pour vérifier qu'on retrouve exactement les mêmes données.`),
`1. Écrire avec df.to_csv(..., sep=";", decimal=",", index=False)
2. Relire avec pd.read_csv(..., sep=";", decimal=",")
3. Comparer les deux tableaux`,
`import pandas as pd

def sauvegarder(df, fichier):
    df.to_csv(fichier, sep=";", decimal=",", index=False, encoding="utf-8-sig")

def relire(fichier):
    return pd.read_csv(fichier, sep=";", decimal=",", encoding="utf-8-sig")`,
      { t1: 'Démarche', t2: 'Python', test: `df = pd.DataFrame({"Produit": ["Stylo", "Règle"], "Prix": [1.5, 1.75]})
sauvegarder(df, "r.csv")
texte = open("r.csv", encoding="utf-8-sig").read()
assert "Prix" in texte and "1,5" in texte and ";" in texte
assert relire("r.csv").equals(df)
print("ok")` }),
  ],
  fiche: F([`Préparer le résultat avec une requête Access, puis l'exporter`, `Données externes → Exporter → Fichier texte (CSV) ou Excel`, `CSV : séparateur ; (virgule décimale), noms de champs sur la première ligne, UTF-8`, `Lecture : pd.read_csv(fichier, sep=";", decimal=",", encoding="utf-8")`, `Vérifier : head(), shape, columns, dtypes`, `Écriture : df.to_csv(fichier, sep=";", decimal=",", index=False, encoding="utf-8-sig")`], `pd.read_csv("f.csv", sep=";", decimal=",")`, [`Mauvais séparateur`, `Décimale non gérée`, `Mauvais encodage`, `Oublier index=False`]),
});

Z('info-pandas-1', {
  title: 'Python minimum et premiers pas avec Pandas', min: 45,
  blocks: [
    B(`Pourquoi Python et Pandas ?`,
      hP(`Une fois les données d'Access exportées, il faut les <b>analyser</b> : calculer des moyennes, repérer les meilleurs clients, tracer des graphiques. <b>Python</b> est un langage simple, et la bibliothèque <b>Pandas</b> manipule les tableaux de données en quelques lignes.`),
      'idea', 'Python و Pandas يخلّيك تحلّل الداتا في سطور قليلة، حاجة تاخذ ساعات في Excel.'),
    B(`Le Python minimum : variables et types`,
      hD(`// Algorithme → Python
// n ← 5                n = 5
// Écrire(n * 2)        print(n * 2)`, `prix = 12.5            # réel (float)
quantite = 3           # entier (int)
produit = "Stylo"      # texte (str)
en_stock = True        # booléen (bool)

total = prix * quantite
print(produit, ":", total, "DT")

print(type(prix))      # <class 'float'>`, ['Correspondance', 'Python']) +
      hP(`Pas de déclaration : le type est celui de la valeur. Les commentaires commencent par <code>#</code>. L'<b>indentation</b> (4 espaces) délimite les blocs.`),
      'trick', 'Python بسيط: ما تعلنش الأنواع، وتكتب # للتعليق، والفراغات في بداية السطر هي اللي تحدّد البلوكات.'),
    B(`Listes et dictionnaires`,
      hP(`Une <b>liste</b> est une suite de valeurs ordonnées (comme un tableau). Un <b>dictionnaire</b> associe des <b>clés</b> à des <b>valeurs</b> (comme une fiche).`) +
      hC(`prix = [1.5, 2.25, 1.75]
print(prix[0])          # 1.5   (les indices commencent à 0)
prix.append(3.0)        # ajoute à la fin
print(len(prix))        # 4

stock = {"Stylo": 100, "Cahier": 40}
print(stock["Cahier"])  # 40
stock["Règle"] = 60     # ajoute une entrée
for produit in stock:
    print(produit, stock[produit])`),
      'idea', 'الliste كيما تابلو، والdictionnaire كيما بطاقة: كل قيمة عندها إسم (الclé).'),
    B(`Conditions, boucles et fonctions`,
      hC(`# condition
if note >= 10:
    print("Admis")
else:
    print("Refusé")

# boucle sur une liste
total = 0
for p in prix:
    total = total + p

# fonction
def ttc(ht, tva):
    return ht * (1 + tva / 100)

print(ttc(100, 19))     # 119.0`) +
      hP(`Ce sont exactement les mêmes idées que dans les chapitres d'algorithmique : <code>if / else</code>, <code>for</code>, <code>def … return</code>.`),
      'trick', 'ما تعلّمتو في الخوارزمية (Si، Pour، Fonction) هو نفسو، كان الكتابة تتبدّل.'),
    B(`Importer Pandas et créer un DataFrame`,
      hP(`Pandas manipule des tableaux appelés <b>DataFrame</b> : des lignes (enregistrements) et des colonnes (champs), comme une table Access. Chaque colonne est une <b>Series</b>.`) +
      hC(`import pandas as pd

df = pd.DataFrame({
    "Produit": ["Stylo", "Cahier", "Règle"],
    "Ville": ["Tunis", "Sfax", "Tunis"],
    "Prix": [1.5, 2.25, 1.75],
})
print(df)`) +
      hTR(['', 'Produit', 'Ville', 'Prix'], [['0', 'Stylo', 'Tunis', '1.5'], ['1', 'Cahier', 'Sfax', '2.25'], ['2', 'Règle', 'Tunis', '1.75']]) +
      hP(`<code>import pandas as pd</code> donne à Pandas le surnom <code>pd</code>. À gauche, la colonne sans titre est l'<b>index</b> des lignes (0, 1, 2…).`),
      'idea', 'DataFrame = جدول: سطور (enregistrements) وأعمدة (champs)، تماما كيما الtable في Access.'),
    B(`Lire un fichier CSV et le découvrir`,
      hC(`df = pd.read_csv("ventes.csv", sep=";", decimal=",", encoding="utf-8")

print(df.head())      # les 5 premières lignes
print(df.tail(3))     # les 3 dernières
print(df.shape)       # (nombre de lignes, nombre de colonnes)
print(df.columns)     # les noms des colonnes
print(df.dtypes)      # le type de chaque colonne
df.info()             # résumé complet`) +
      hT(['Instruction', 'Rôle'], [['<code>df.head(n)</code>', 'affiche les n premières lignes (5 par défaut)'], ['<code>df.shape</code>', 'dimensions : (lignes, colonnes)'], ['<code>df.columns</code>', 'liste des noms de colonnes'], ['<code>df.dtypes</code>', 'types des colonnes (int64, float64, object = texte)'], ['<code>len(df)</code>', 'nombre de lignes']]),
      'trick', 'أول ما تفتح fichier جديد: head() باش تشوف شكلو، shape لعدد السطور والأعمدة، dtypes للأنواع.'),
    B(`Sélectionner une colonne`,
      hC(`prix = df["Prix"]               # une colonne (Series)
print(prix.sum())                # total
print(prix.mean())               # moyenne
print(prix.max())                # maximum
villes = df["Ville"]
print(villes.unique())           # valeurs différentes

sous_tableau = df[["Produit", "Prix"]]   # plusieurs colonnes : double crochet`) +
      hP(`<b>Attention</b> : une colonne s'écrit avec <b>un</b> crochet et le nom entre guillemets ; plusieurs colonnes demandent une <b>liste</b> donc <b>deux</b> crochets.`),
      'warn', 'عمود واحد: df["Prix"]. وكان تحب برشا أعمدة: df[["Produit", "Prix"]] (بجوج crochets، خاطرها liste).'),
    B(`Erreurs fréquentes`,
      hUL(`Oublier <code>import pandas as pd</code>.`, `Se tromper dans le <b>nom d'une colonne</b> (majuscules, accents) : <code>KeyError</code>. On vérifie avec <code>df.columns</code>.`, `Oublier <code>sep=";"</code> ou <code>decimal=","</code> dans <code>read_csv</code>.`, `Écrire <code>df["Produit", "Prix"]</code> au lieu de <code>df[["Produit", "Prix"]]</code>.`, `Confondre <code>df.shape</code> (un attribut, sans parenthèses) et <code>df.head()</code> (une méthode, avec parenthèses).`),
      'warn', 'KeyError معناها إسم العمود غالط. اطبع df.columns وانسخ الإسم بالضبط.'),
  ],
  ex: [
    hX('Débutant', hP(`Écris la fonction <code>total_ttc(prix, tva)</code> qui reçoit une liste de prix hors taxe et un taux de TVA en pourcentage, et retourne le total toutes taxes comprises.`),
`1. Initialiser total à 0
2. Pour chaque prix de la liste : ajouter prix × (1 + tva / 100)
3. Retourner total`,
`def total_ttc(prix, tva):
    total = 0
    for p in prix:
        total = total + p * (1 + tva / 100)
    return total`,
      { t1: 'Démarche', t2: 'Python', test: `assert abs(total_ttc([100, 50], 19) - 178.5) < 1e-9
assert total_ttc([], 19) == 0
assert abs(total_ttc([10], 0) - 10) < 1e-9
print("ok")` }),
    hX('Débutant', hP(`Un dictionnaire <code>stock</code> associe chaque produit à sa quantité. Écris la fonction <code>a_commander(stock, seuil)</code> qui retourne la liste (triée par ordre alphabétique) des produits dont la quantité est inférieure au seuil.`),
`1. Créer une liste vide
2. Pour chaque produit du dictionnaire : si quantité < seuil, l'ajouter à la liste
3. Trier la liste et la retourner`,
`def a_commander(stock, seuil):
    liste = []
    for produit in stock:
        if stock[produit] < seuil:
            liste.append(produit)
    liste.sort()
    return liste`,
      { t1: 'Démarche', t2: 'Python', test: `stock = {"Stylo": 100, "Cahier": 12, "Règle": 5, "Gomme": 30}
assert a_commander(stock, 20) == ["Cahier", "Règle"]
assert a_commander(stock, 1) == []
assert a_commander({}, 10) == []
print("ok")` }),
    hX('Maîtrise', hP(`Écris la fonction <code>creer()</code> qui construit et retourne le DataFrame de 3 produits (Produit, Ville, Prix) du cours. Vérifie ses dimensions et ses colonnes.`),
`1. Importer pandas
2. Construire un dictionnaire : une clé par colonne, une liste de valeurs par clé
3. Le transformer en DataFrame avec pd.DataFrame
4. Contrôler shape et columns`,
`import pandas as pd

def creer():
    return pd.DataFrame({
        "Produit": ["Stylo", "Cahier", "Règle"],
        "Ville": ["Tunis", "Sfax", "Tunis"],
        "Prix": [1.5, 2.25, 1.75],
    })`,
      { t1: 'Démarche', t2: 'Python', test: `df = creer()
assert df.shape == (3, 3)
assert list(df.columns) == ["Produit", "Ville", "Prix"]
assert df["Prix"].max() == 2.25
assert sorted(df["Ville"].unique()) == ["Sfax", "Tunis"]
print("ok")` }),
    hX('Maîtrise', hP(`Écris la fonction <code>resume(fichier)</code> qui lit un CSV (séparateur « ; », virgule décimale) avec Pandas et retourne le triplet (nombre de lignes, nombre de colonnes, liste des noms de colonnes).`),
`1. Lire le fichier avec read_csv (sep, decimal)
2. Récupérer df.shape → lignes et colonnes
3. Convertir df.columns en liste
4. Retourner le triplet`,
`import pandas as pd

def resume(fichier):
    df = pd.read_csv(fichier, sep=";", decimal=",", encoding="utf-8")
    lignes, colonnes = df.shape
    return lignes, colonnes, list(df.columns)`,
      { t1: 'Démarche', t2: 'Python', test: `f = open("v.csv", "w", encoding="utf-8")
f.write("Produit;Ville;Prix\\nStylo;Tunis;1,5\\nCahier;Sfax;2,25\\nRègle;Tunis;1,75\\n")
f.close()
assert resume("v.csv") == (3, 3, ["Produit", "Ville", "Prix"])
print("ok")` }),
  ],
  fiche: F([`Python : variables sans déclaration, # commentaire, indentation`, `Liste : [1, 2, 3], indices de 0 ; dictionnaire : {"clé": valeur}`, `if / elif / else, for … in, def … return`, `import pandas as pd ; DataFrame = tableau, Series = colonne`, `pd.read_csv(fichier, sep=";", decimal=",")`, `head(), tail(), shape, columns, dtypes, info()`, `Une colonne : df["Col"] ; plusieurs : df[["A", "B"]]`], `df = pd.read_csv("f.csv", sep=";", decimal=",")`, [`Oublier l'import`, `Faute dans le nom d'une colonne`, `Oublier sep et decimal`, `Un seul crochet pour plusieurs colonnes`]),
});

Z('info-pandas-2', {
  title: 'Manipuler un DataFrame', min: 45,
  blocks: [
    B(`Le tableau d'exemple`,
      hP(`Dans tout le chapitre, on travaille sur ce DataFrame <code>df</code> de ventes :`) +
      hTR(['', 'Produit', 'Ville', 'Prix', 'Quantite'], [['0', 'Stylo', 'Tunis', '1.5', '100'], ['1', 'Cahier', 'Sfax', '2.25', '40'], ['2', 'Règle', 'Tunis', '1.75', '60'], ['3', 'Gomme', 'Sousse', '0.5', '200'], ['4', 'Classeur', 'Sfax', '4.0', '25']]) +
      hP(`Manipuler un DataFrame, c'est <b>sélectionner</b> des données, les <b>filtrer</b>, les <b>trier</b>, en <b>calculer</b> de nouvelles et <b>nettoyer</b> les valeurs manquantes.`),
      'idea', 'نفس العمليات متاع Access (SELECT، WHERE، ORDER BY) أما في Python.'),
    B(`Sélectionner : colonnes et lignes`,
      hC(`df["Prix"]                       # une colonne
df[["Produit", "Prix"]]          # plusieurs colonnes

df.iloc[0]                       # la ligne de position 0
df.iloc[1:3]                     # lignes de position 1 et 2
df.loc[2, "Produit"]             # ligne d'index 2, colonne Produit
df.loc[0:2, ["Produit", "Prix"]] # lignes d'index 0 à 2 (2 inclus)`) +
      hT(['', '<code>iloc</code>', '<code>loc</code>'], [['Repère les lignes par', 'leur <b>position</b> (0, 1, 2…)', 'leur <b>index</b> (étiquette)'], ['Fin de l\'intervalle', 'exclue (comme range)', '<b>incluse</b>']]),
      'warn', 'iloc بالموضع (نهاية مستثناة)، loc بالإسم/الindex (نهاية مضافة). ما تخلطش بيناتهم.'),
    B(`Filtrer les lignes`,
      hP(`On place une <b>condition</b> entre crochets : seules les lignes pour lesquelles elle est vraie sont gardées. C'est le <code>WHERE</code> de SQL.`) +
      hC(`df[df["Prix"] > 1.6]                              # prix supérieur à 1,6
df[df["Ville"] == "Tunis"]                       # ville égale à Tunis
df[(df["Prix"] > 1) & (df["Ville"] == "Tunis")]  # ET : &
df[(df["Ville"] == "Sfax") | (df["Ville"] == "Sousse")]  # OU : |
df[df["Ville"].isin(["Sfax", "Sousse"])]         # appartient à une liste`) +
      hP(`<b>Attention</b> : on écrit <code>&amp;</code> (et), <code>|</code> (ou), <code>~</code> (non), pas <code>and</code>, <code>or</code>, <code>not</code>. Et <b>chaque condition doit être entre parenthèses</b>.`),
      'warn', 'في Pandas نستعملو & و | موش and/or. وكل شرط بين أقواس: (df["Prix"] > 1) & (df["Ville"] == "Tunis").'),
    B(`Trier`,
      hC(`df.sort_values("Prix")                                    # croissant
df.sort_values("Prix", ascending=False)                    # décroissant
df.sort_values(["Ville", "Prix"], ascending=[True, False]) # sur deux colonnes

df = df.sort_values("Prix")        # il faut REAFFECTER pour garder le tri`) +
      hP(`<code>sort_values</code> <b>ne modifie pas</b> le tableau d'origine : il renvoie un nouveau tableau trié. Pour le garder, on l'affecte à une variable.`),
      'trick', 'sort_values ترجّع نسخة مرتبة. كان تحب تحفظها، لازم df = df.sort_values(...).'),
    B(`Créer et modifier des colonnes`,
      hP(`Une opération sur une colonne s'applique à <b>toutes ses valeurs à la fois</b> : pas besoin de boucle.`) +
      hC(`df["Total"] = df["Prix"] * df["Quantite"]        # nouvelle colonne
df["TTC"] = df["Prix"] * 1.19                       # prix avec 19 % de TVA

df.loc[df["Ville"] == "Sousse", "Prix"] = 0.6       # modifier des valeurs ciblées

df = df.rename(columns={"Quantite": "Qte"})         # renommer
df = df.drop(columns=["TTC"])                       # supprimer une colonne`) +
      hTR(['Produit', 'Prix', 'Quantite', 'Total'], [['Stylo', '1.5', '100', '150.0'], ['Cahier', '2.25', '40', '90.0'], ['Règle', '1.75', '60', '105.0']]),
      'idea', 'df["Total"] = df["Prix"] * df["Quantite"] يحسب الضرب لكل السطور مرة وحدة. بلا boucle.'),
    B(`Les valeurs manquantes`,
      hP(`Des cellules vides sont lues comme <b>NaN</b> (« not a number »). On peut les repérer et les traiter.`) +
      hC(`df["Prix"].isna()                    # True là où la valeur manque
df["Prix"].isna().sum()              # combien de valeurs manquent
df.dropna()                          # supprime les lignes incomplètes
df["Prix"].fillna(0)                 # remplace les NaN par 0
df["Prix"].fillna(df["Prix"].mean()) # ... ou par la moyenne de la colonne`) +
      hP(`Choisir entre supprimer et remplacer dépend du contexte : remplacer une note manquante par 0 change la moyenne, la remplacer par la moyenne de la classe la conserve.`),
      'warn', 'NaN مرة تخرّب الحسابات. افحصها بـ isna().sum() قبل ما تحلّل.'),
    B(`Combiner plusieurs opérations`,
      hP(`On enchaîne les opérations : filtrer, calculer, trier, garder les meilleures lignes.`) +
      hC(`top3 = (df[df["Ville"] != "Sousse"]
        .sort_values("Prix", ascending=False)
        .head(3))
print(top3[["Produit", "Prix"]])`) +
      hP(`Lecture : on enlève les ventes de Sousse, on trie par prix décroissant, on garde les 3 premières lignes. Les parenthèses extérieures permettent d'écrire la chaîne sur plusieurs lignes.`),
      'trick', 'الاستراتيجية: صفّي (filter) → رتّب (sort) → خذ الأولين (head). كل عملية تكمّل اللي قبلها.'),
    B(`Erreurs fréquentes`,
      hUL(`Oublier les <b>parenthèses</b> autour de chaque condition avec <code>&amp;</code> ou <code>|</code>.`, `Utiliser <code>and</code> / <code>or</code> au lieu de <code>&amp;</code> / <code>|</code>.`, `Croire que <code>sort_values</code>, <code>rename</code> ou <code>drop</code> modifient le tableau : il faut <b>réaffecter</b>.`, `Confondre <code>loc</code> et <code>iloc</code>.`, `Écrire <code>df["Ville"] = "Tunis"</code> au lieu de <code>df["Ville"] == "Tunis"</code> (affectation contre comparaison).`),
      'warn', '= يبدّل، == يقارن. df["Ville"] = "Tunis" يغيّر كل الأعمدة لتونس!'),
  ],
  ex: [
    hX('Débutant', hP(`Écris la fonction <code>filtrer(df)</code> qui retourne les lignes de <code>df</code> dont le prix est supérieur à 1 <b>et</b> dont la ville est « Tunis ».`),
`1. Construire la condition « Prix > 1 », entre parenthèses
2. Construire la condition « Ville == 'Tunis' », entre parenthèses
3. Les combiner avec & et filtrer le tableau`,
`def filtrer(df):
    return df[(df["Prix"] > 1) & (df["Ville"] == "Tunis")]`,
      { t1: 'Démarche', t2: 'Python', test: `import pandas as pd
df = pd.DataFrame({"Produit": ["Stylo", "Cahier", "Règle", "Gomme"], "Ville": ["Tunis", "Sfax", "Tunis", "Tunis"], "Prix": [1.5, 2.25, 1.75, 0.5]})
r = filtrer(df)
assert list(r["Produit"]) == ["Stylo", "Règle"]
print("ok")` }),
    hX('Débutant', hP(`Écris la fonction <code>ajouter_total(df)</code> qui ajoute une colonne <b>Total</b> (Prix × Quantite) et retourne le tableau trié du total le plus grand au plus petit.`),
`1. Créer la colonne Total = Prix * Quantite
2. Trier sur Total, ordre décroissant
3. Retourner le tableau trié (réaffecter !)`,
`def ajouter_total(df):
    df = df.copy()
    df["Total"] = df["Prix"] * df["Quantite"]
    df = df.sort_values("Total", ascending=False)
    return df`,
      { t1: 'Démarche', t2: 'Python', test: `import pandas as pd
df = pd.DataFrame({"Produit": ["Stylo", "Cahier", "Règle"], "Prix": [1.5, 2.25, 1.75], "Quantite": [100, 40, 60]})
r = ajouter_total(df)
assert list(r["Produit"]) == ["Stylo", "Règle", "Cahier"]
assert list(r["Total"]) == [150.0, 105.0, 90.0]
assert "Total" not in df.columns
print("ok")` }),
    hX('Maîtrise', hP(`Une colonne <b>Note</b> contient des valeurs manquantes. Écris la fonction <code>remplacer_nan(df)</code> qui les remplace par la <b>moyenne</b> des notes présentes et retourne le tableau.`),
`1. Calculer la moyenne de la colonne (les NaN sont ignorés automatiquement)
2. Remplacer les valeurs manquantes par cette moyenne avec fillna
3. Retourner le tableau`,
`def remplacer_nan(df):
    df = df.copy()
    moyenne = df["Note"].mean()
    df["Note"] = df["Note"].fillna(moyenne)
    return df`,
      { t1: 'Démarche', t2: 'Python', test: `import pandas as pd
import numpy as np
df = pd.DataFrame({"Nom": ["Aya", "Sami", "Nour", "Karim"], "Note": [10.0, np.nan, 14.0, np.nan]})
r = remplacer_nan(df)
assert r["Note"].isna().sum() == 0
assert list(r["Note"]) == [10.0, 12.0, 14.0, 12.0]
print("ok")` }),
    hX('Maîtrise', hP(`Écris la fonction <code>top3(df)</code> qui : renomme la colonne <b>Quantite</b> en <b>Qte</b>, supprime la colonne <b>Ville</b>, puis retourne les 3 lignes qui ont la plus grande valeur de <b>Qte</b>, de la plus grande à la plus petite.`),
`1. Renommer la colonne Quantite en Qte
2. Supprimer la colonne Ville
3. Trier sur Qte en décroissant
4. Garder les 3 premières lignes`,
`def top3(df):
    df = df.rename(columns={"Quantite": "Qte"})
    df = df.drop(columns=["Ville"])
    df = df.sort_values("Qte", ascending=False)
    return df.head(3)`,
      { t1: 'Démarche', t2: 'Python', test: `import pandas as pd
df = pd.DataFrame({"Produit": ["Stylo", "Cahier", "Règle", "Gomme", "Classeur"], "Ville": ["Tunis", "Sfax", "Tunis", "Sousse", "Sfax"], "Quantite": [100, 40, 60, 200, 25]})
r = top3(df)
assert list(r.columns) == ["Produit", "Qte"]
assert list(r["Produit"]) == ["Gomme", "Stylo", "Règle"]
assert list(r["Qte"]) == [200, 100, 60]
print("ok")` }),
  ],
  fiche: F([`Colonne : df["A"] ; plusieurs : df[["A", "B"]]`, `Lignes : iloc (position), loc (étiquette, fin incluse)`, `Filtrer : df[(cond1) & (cond2)], | pour OU, ~ pour NON, isin([...])`, `Trier : df.sort_values("A", ascending=False) (réaffecter)`, `Nouvelle colonne : df["T"] = df["P"] * df["Q"]`, `rename(columns={...}), drop(columns=[...])`, `Valeurs manquantes : isna(), dropna(), fillna(valeur)`], `df[(df["A"] > 1) & (df["B"] == "x")]`, [`Conditions sans parenthèses`, `and / or au lieu de & / |`, `Oublier de réaffecter après un tri`, `= au lieu de ==`]),
});

Z('info-pandas-3', {
  title: 'Analyser et représenter les données', min: 45,
  blocks: [
    B(`Les statistiques de base`,
      hC(`import pandas as pd

df["Prix"].mean()      # moyenne
df["Prix"].median()    # médiane
df["Prix"].min()       # minimum
df["Prix"].max()       # maximum
df["Prix"].sum()       # somme
df["Prix"].std()       # écart-type
df["Prix"].count()     # nombre de valeurs non vides

df.describe()          # résumé de toutes les colonnes numériques`) +
      hTR(['', 'Prix', 'Quantite'], [['count', '5', '5'], ['mean', '2.0', '85.0'], ['min', '0.5', '25.0'], ['max', '4.0', '200.0']]) +
      hP(`<code>describe()</code> donne en une seule instruction le nombre de valeurs, la moyenne, l'écart-type, le minimum, les quartiles et le maximum.`),
      'idea', 'describe() يعطيك الملخص الكامل في سطر واحد: المعدّل، الأدنى، الأقصى، والتوزيع.'),
    B(`Compter les valeurs : value_counts`,
      hC(`df["Ville"].value_counts()
# Tunis     2
# Sfax      2
# Sousse    1

df["Ville"].value_counts(normalize=True)   # en proportions
df["Ville"].nunique()                      # nombre de villes différentes`) +
      hP(`<code>value_counts()</code> compte combien de lignes ont chaque valeur : c'est l'équivalent de <code>GROUP BY … COUNT(*)</code> pour une colonne de texte.`),
      'trick', 'value_counts() = عدد السطور لكل قيمة. تعطيك مباشرة قدّاش من مبيعات في كل ولاية.'),
    B(`Regrouper : groupby`,
      hP(`<code>groupby</code> forme des groupes de lignes ayant la même valeur dans une colonne, puis on applique une <b>fonction d'agrégation</b> à chaque groupe. C'est l'équivalent de <code>GROUP BY</code> en SQL.`) +
      hC(`df["Total"] = df["Prix"] * df["Quantite"]

ca = df.groupby("Ville")["Total"].sum()        # chiffre d'affaires par ville
print(ca)
# Ville
# Sfax      190.0
# Sousse    100.0
# Tunis     255.0

df.groupby("Ville")["Prix"].mean()             # prix moyen par ville
df.groupby("Ville").agg({"Prix": "mean", "Quantite": "sum"})   # plusieurs calculs`) +
      hP(`Lecture : « regroupe par Ville, prends la colonne Total, fais la somme ». Le résultat est une Series dont l'index est la ville.`),
      'warn', 'groupby وحدها ما تعطي شي. لازم تزيد دالة: sum() ولا mean() ولا count().'),
    B(`Représenter avec des graphiques`,
      hP(`On trace avec <b>matplotlib</b>, intégrée à Pandas : la méthode <code>plot</code> d'une colonne ou d'un tableau dessine un graphique.`) +
      hC(`import matplotlib.pyplot as plt

ca = df.groupby("Ville")["Total"].sum()

ca.plot(kind="bar")                      # diagramme en barres
plt.title("Chiffre d'affaires par ville")
plt.xlabel("Ville")
plt.ylabel("DT")
plt.show()                               # affiche la fenêtre

# plt.savefig("ca.png")                  # ou enregistre une image`) +
      hP(`Sans <code>plt.show()</code> (ou <code>savefig</code>), rien ne s'affiche dans un programme.`),
      'trick', 'بلا plt.show() ما يطلع حتى رسم. وزيد دايما title وxlabel وylabel باش الرسم يتفهم.'),
    B(`Choisir le bon graphique`,
      hT(['Je veux montrer…', 'Graphique', 'Instruction'], [
        ['Comparer des catégories (ventes par ville)', 'barres', '<code>kind="bar"</code>'],
        ['Une évolution dans le temps (ventes par mois)', 'courbe', '<code>kind="line"</code>'],
        ['La part de chaque catégorie dans un total', 'secteurs (camembert)', '<code>kind="pie"</code>'],
        ['La répartition de valeurs numériques (notes)', 'histogramme', '<code>kind="hist"</code>'],
      ]) +
      hC(`ca.plot(kind="pie", autopct="%1.1f%%")      # pourcentages sur le camembert
df["Prix"].plot(kind="hist", bins=5)           # histogramme en 5 classes`),
      'idea', 'سؤال: شنوة نحب نبرز؟ مقارنة → barres. تطوّر في الزمن → courbe. حصّة من المجموع → secteurs. توزيع → histogramme.'),
    B(`Un exemple complet d'analyse`,
      hP(`Du fichier CSV exporté d'Access jusqu'au graphique : le schéma de toutes les analyses.`) +
      hC(`import pandas as pd
import matplotlib.pyplot as plt

# 1. Charger
df = pd.read_csv("ventes.csv", sep=";", decimal=",", encoding="utf-8")

# 2. Préparer
df["Total"] = df["Prix"] * df["Quantite"]

# 3. Analyser
ca = df.groupby("Ville")["Total"].sum().sort_values(ascending=False)
print("Meilleure ville :", ca.index[0], ca.iloc[0], "DT")

# 4. Représenter
ca.plot(kind="bar", title="Chiffre d'affaires par ville")
plt.ylabel("DT")
plt.show()`) +
      hP(`<code>ca.index[0]</code> donne le nom de la première ville du classement, et <code>ca.iloc[0]</code> son chiffre d'affaires.`),
      'trick', 'الخطوات الأربعة: حمّل، حضّر (أعمدة جديدة)، حلّل (groupby)، ارسم (plot). كل تحليل يمشي هكا.'),
    B(`Erreurs fréquentes`,
      hUL(`Oublier <code>plt.show()</code> : aucun graphique n'apparaît.`, `<code>groupby</code> sans fonction d'agrégation ensuite.`, `Calculer la moyenne d'une colonne qui contient du <b>texte</b> (type <code>object</code>) : il faut d'abord la convertir en nombre.`, `Choisir un graphique inadapté (un camembert avec 20 catégories).`, `Oublier le titre et les légendes d'axes.`, `Confondre <code>value_counts()</code> (compte des lignes) et <code>sum()</code> (additionne des valeurs).`),
      'warn', 'كان ماعدتش تقدر تحسب المعدّل، شوف dtypes: العمود يمكن يكون نص. حوّلو بـ pd.to_numeric ولا صحّح decimal.'),
  ],
  ex: [
    hX('Débutant', hP(`Écris la fonction <code>stats(df, colonne)</code> qui retourne le triplet (moyenne, minimum, maximum) d'une colonne numérique.`),
`1. Sélectionner la colonne : df[colonne]
2. Calculer mean(), min(), max()
3. Retourner les trois valeurs`,
`def stats(df, colonne):
    c = df[colonne]
    return c.mean(), c.min(), c.max()`,
      { t1: 'Démarche', t2: 'Python', test: `import pandas as pd
df = pd.DataFrame({"Prix": [1.5, 2.25, 1.75, 0.5, 4.0]})
m, mi, ma = stats(df, "Prix")
assert abs(m - 2.0) < 1e-9 and mi == 0.5 and ma == 4.0
print("ok")` }),
    hX('Débutant', hP(`Écris la fonction <code>effectifs(df, colonne)</code> qui retourne un dictionnaire donnant, pour chaque valeur d'une colonne de texte, le nombre de lignes correspondantes.`),
`1. Appliquer value_counts à la colonne
2. Convertir le résultat en dictionnaire
3. Retourner le dictionnaire`,
`def effectifs(df, colonne):
    return df[colonne].value_counts().to_dict()`,
      { t1: 'Démarche', t2: 'Python', test: `import pandas as pd
df = pd.DataFrame({"Ville": ["Tunis", "Sfax", "Tunis", "Sousse", "Sfax", "Tunis"]})
assert effectifs(df, "Ville") == {"Tunis": 3, "Sfax": 2, "Sousse": 1}
print("ok")` }),
    hX('Maîtrise', hP(`Écris la fonction <code>meilleure_ville(df)</code> qui calcule, pour chaque ville, le chiffre d'affaires (somme de Prix × Quantite) et retourne le couple (nom de la meilleure ville, son chiffre d'affaires).`),
`1. Ajouter la colonne Total = Prix * Quantite
2. Regrouper par Ville et sommer Total
3. Trouver la ville de somme maximale (idxmax) et sa valeur`,
`def meilleure_ville(df):
    df = df.copy()
    df["Total"] = df["Prix"] * df["Quantite"]
    ca = df.groupby("Ville")["Total"].sum()
    ville = ca.idxmax()
    return ville, ca[ville]`,
      { t1: 'Démarche', t2: 'Python', test: `import pandas as pd
df = pd.DataFrame({"Ville": ["Tunis", "Sfax", "Tunis", "Sousse", "Sfax"], "Prix": [1.5, 2.25, 1.75, 0.5, 4.0], "Quantite": [100, 40, 60, 200, 25]})
v, ca = meilleure_ville(df)
assert v == "Tunis" and abs(ca - 255.0) < 1e-9
print("ok")` }),
    hX('Maîtrise', hP(`Écris la fonction <code>tracer(df, fichier)</code> qui trace un diagramme en barres du chiffre d'affaires par ville, avec un titre et un nom d'axe, et l'enregistre dans le fichier image indiqué.`),
`1. Calculer le chiffre d'affaires par ville (groupby + sum)
2. Tracer avec plot(kind="bar")
3. Ajouter un titre et le nom des axes
4. Enregistrer avec savefig, puis fermer la figure`,
`import matplotlib.pyplot as plt

def tracer(df, fichier):
    df = df.copy()
    df["Total"] = df["Prix"] * df["Quantite"]
    ca = df.groupby("Ville")["Total"].sum()
    ca.plot(kind="bar")
    plt.title("Chiffre d'affaires par ville")
    plt.xlabel("Ville")
    plt.ylabel("DT")
    plt.savefig(fichier)
    plt.close()`,
      { t1: 'Démarche', t2: 'Python', test: `import os
import pandas as pd
df = pd.DataFrame({"Ville": ["Tunis", "Sfax", "Tunis"], "Prix": [1.5, 2.25, 1.75], "Quantite": [100, 40, 60]})
tracer(df, "ca.png")
assert os.path.exists("ca.png") and os.path.getsize("ca.png") > 1000
print("ok")` }),
  ],
  fiche: F([`Statistiques : mean(), median(), min(), max(), sum(), std(), describe()`, `value_counts() : effectif de chaque valeur`, `groupby("A")["B"].sum() : regrouper puis agréger (équivalent de GROUP BY)`, `idxmax() : étiquette de la valeur maximale`, `Graphiques : plot(kind="bar" | "line" | "pie" | "hist")`, `Toujours un titre, des noms d'axes, puis plt.show() ou plt.savefig()`, `Schéma : charger, préparer, analyser, représenter`], `df.groupby("A")["B"].sum().plot(kind="bar")`, [`Oublier plt.show()`, `groupby sans agrégation`, `Calculer sur une colonne de texte`, `Graphique mal choisi`]),
});

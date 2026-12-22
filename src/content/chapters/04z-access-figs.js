// Schémas de l'interface de Microsoft Access (SVG dessinés à la main, pas des captures réelles) pour les chapitres Access du Bac Éco.
const fgT = (x, y, s, o) => { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 13) + '" font-weight="' + (o.w || 400) + '" fill="' + (o.c || '#222') + '" text-anchor="' + (o.a || 'start') + '"' + (o.m ? ' font-family="Consolas,Menlo,monospace"' : '') + '>' + hE(s) + '</text>'; };
const fgR = (x, y, w, h, f, st, rx) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (f || '#fff') + '"' + (st ? ' stroke="' + st + '"' : '') + ' rx="' + (rx || 0) + '"/>';
const fgN = (n, x, y) => '<circle cx="' + x + '" cy="' + y + '" r="11" fill="#D6336C"/><text x="' + x + '" y="' + (y + 4.5) + '" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">' + n + '</text>';
const fgBtn = (x, y, w, label, on) => fgR(x, y, w, 40, on ? '#6B2C2C' : '#3A3A3A', on ? '#E57373' : '#5A5A5A', 3) + fgT(x + w / 2, y + 25, label, { s: 11.5, a: 'middle', w: on ? 700 : 400, c: '#F0F0F0' });
// Cadre commun, au thème sombre d'Access (Microsoft 365) : barre de titre, onglets, ruban, volet de navigation, barre d'état
const fgFrame = (title, tabs, active, ribbon, nav, h, status) => {
  let s = '<svg viewBox="0 0 760 ' + h + '" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial,sans-serif" role="img" aria-label="' + hE(title) + '">';
  s += fgR(0, 0, 760, h, '#1B1B1B', '#555', 4) + fgR(0, 0, 760, 26, '#0F0F0F', null, 4) + fgT(10, 18, title, { s: 12, c: '#DDD', w: 600 });
  s += fgR(0, 26, 760, 24, '#0F0F0F');
  let x = 10;
  tabs.forEach(t => { const w = t.length * 6.6 + 18; const on = t === active; s += (on ? fgR(x - 6, 47, w - 6, 3, '#F28B82') : '') + fgT(x, 43, t, { s: 12, w: on ? 700 : 400, c: on ? '#F28B82' : '#EEE' }); x += w + 8; });
  s += fgR(0, 50, 760, 54, '#2B2B2B', '#444') + ribbon;
  if (nav) s += fgR(0, 104, 150, h - 124, '#000', '#333') + fgT(10, 122, 'Tous les objets Access', { s: 11, w: 700, c: '#F28B82' }) + nav.map((n, i) => fgT(18, 144 + i * 20, n, { s: 12, c: '#EEE' })).join('');
  s += fgR(0, h - 20, 760, 20, '#000') + fgT(8, h - 6, status || 'Prêt', { s: 11, c: '#DDD' });
  return s;
};
const fgTabs = ['Fichier', 'Accueil', 'Créer', 'Données externes', 'Outils de base de données', 'Aide'];
const hFig = (svg, cap) => '<figure class="shot">' + svg + '</svg><figcaption>' + cap + '</figcaption></figure>';

// 1. Table en mode Création
const figTable = () => {
  const rows = [['IdEleve', 'NuméroAuto', true], ['Nom', 'Texte court', false], ['Prenom', 'Texte court', false], ['DateNaissance', 'Date/Heure', false], ['IdClasse', 'Numérique', false]];
  let s = fgFrame('Gestion_Lycee : Base de données – Eleves', fgTabs.concat(['Création de table']), 'Création de table',
    fgBtn(12, 56, 76, 'Affichage') + fgBtn(96, 56, 88, 'Clé primaire', true) + fgBtn(192, 56, 100, 'Insérer des lignes') + fgBtn(300, 56, 100, 'Supprimer lignes'), ['Tables', '  Classes', '  Eleves', 'Requêtes', 'Formulaires'], 382, 'Mode Création');
  s += fgR(160, 112, 590, 22, '#E9E9E9', '#CFCFCF') + fgT(190, 128, 'Nom du champ', { s: 12, w: 700 }) + fgT(340, 128, 'Type de données', { s: 12, w: 700 }) + fgT(500, 128, 'Description (facultative)', { s: 12, w: 700 });
  rows.forEach((r, i) => { const y = 134 + i * 24; s += fgR(160, y, 590, 24, i === 0 ? '#FFF6D6' : '#fff', '#DCDCDC') + (r[2] ? fgT(168, y + 17, '🔑', { s: 13 }) : '') + fgT(190, y + 17, r[0], { s: 13 }) + fgT(340, y + 17, r[1], { s: 13 }); });
  s += fgR(160, 266, 590, 86, '#fff', '#CFCFCF') + fgT(170, 284, 'Propriétés du champ : Nom', { s: 12, w: 700, c: '#A4373A' }) + fgT(170, 306, 'Taille du champ', { s: 12 }) + fgT(310, 306, '50', { s: 12, w: 700 }) + fgT(170, 326, 'Null interdit', { s: 12 }) + fgT(310, 326, 'Oui', { s: 12, w: 700 }) + fgT(170, 346, 'Valeur par défaut', { s: 12 }) + fgT(310, 346, '(vide)', { s: 12, c: '#888' });
  s += fgN(1, 150, 148) + fgN(2, 480, 146) + fgN(3, 745, 290) + fgN(4, 96, 66);
  return hFig(s, 'Création d\'une table en <b>Mode Création</b> (schéma de l\'écran Access). <b>1</b> écrire le nom du champ ; <b>2</b> choisir son type dans la liste ; <b>3</b> régler les propriétés (taille, champ obligatoire…) ; <b>4</b> sélectionner la ligne de l\'identifiant puis cliquer sur <b>Clé primaire</b> (la petite clé apparaît).');
};

// 2. Fenêtre des relations
const figRelations = () => {
  let s = fgFrame('Gestion_Lycee : Base de données – Relations', fgTabs, 'Outils de base de données',
    fgBtn(12, 56, 96, 'Relations', true) + fgBtn(116, 56, 120, 'Dépendances d\'objets') + fgBtn(244, 56, 100, 'Documentaliste'), null, 352);
  const box = (x, name, fields) => fgR(x, 125, 170, 24 + fields.length * 22, '#fff', '#555') + fgR(x, 125, 170, 24, '#A4373A') + fgT(x + 85, 142, name, { s: 12.5, a: 'middle', c: '#fff', w: 700 }) + fields.map((f, i) => fgT(x + 10, 166 + i * 22, f[0], { s: 12.5, w: f[1] ? 700 : 400 })).join('');
  s += box(60, 'Classes', [['🔑 IdClasse', 1], ['Libelle', 0]]) + box(360, 'Eleves', [['🔑 IdEleve', 1], ['Nom', 0], ['Prenom', 0], ['IdClasse', 0]]);
  s += '<path d="M230 160 L360 230" stroke="#222" stroke-width="2" fill="none"/>' + fgT(236, 154, '1', { s: 15, w: 700 }) + fgT(336, 222, '∞', { s: 17, w: 700 });
  s += fgR(540, 215, 205, 105, '#fff', '#888', 3) + fgT(550, 233, 'Modifier les relations', { s: 12, w: 700 }) + fgR(550, 244, 14, 14, '#fff', '#444') + fgT(554, 256, '✓', { s: 12 }) + fgT(570, 256, 'Appliquer l\'intégrité référentielle', { s: 11 }) + fgR(550, 264, 14, 14, '#fff', '#444') + fgT(570, 276, 'Mettre à jour en cascade', { s: 11 }) + fgR(550, 284, 14, 14, '#fff', '#444') + fgT(570, 296, 'Supprimer en cascade', { s: 11 });
  s += fgN(1, 52, 132) + fgN(2, 528, 251) + fgN(3, 290, 180);
  return hFig(s, 'Fenêtre <b>Relations</b> (Outils de base de données → Relations). <b>1</b> on ajoute les tables, puis on <b>tire</b> la clé primaire (Classes.IdClasse) sur la clé étrangère (Eleves.IdClasse) ; <b>2</b> on coche « Appliquer l\'intégrité référentielle » ; <b>3</b> le trait indique la relation un-à-plusieurs (<b>1</b> côté Classes, <b>∞</b> côté Eleves).');
};

// 3. Requête de sélection en mode Création
const figQuery = () => {
  let s = fgFrame('Gestion_Lycee : Base de données – Requête1', fgTabs.concat(['Création de requête']), 'Création de requête',
    fgBtn(12, 56, 76, 'Exécuter !', true) + fgBtn(96, 56, 100, 'Sélection') + fgBtn(204, 56, 120, 'Affichage SQL') + fgBtn(332, 56, 96, 'Totaux Σ'), ['Tables', '  Classes', '  Eleves', 'Requêtes', '  Requête1'], 382, 'Mode Création');
  s += fgR(160, 112, 590, 92, '#fff', '#CFCFCF') + fgR(180, 120, 130, 78, '#fff', '#555') + fgR(180, 120, 130, 20, '#A4373A') + fgT(245, 135, 'Eleves', { s: 12, a: 'middle', c: '#fff', w: 700 }) + ['IdEleve', 'Nom', 'IdClasse', 'Moyenne'].map((f, i) => fgT(188, 156 + i * 14, f, { s: 11 })).join('');
  const cols = [['Nom', 'Eleves', '', true, ''], ['Moyenne', 'Eleves', 'Décroissant', true, '>=10']];
  s += fgR(160, 212, 590, 134, '#fff', '#CFCFCF');
  ['Champ :', 'Table :', 'Tri :', 'Afficher :', 'Critères :'].forEach((l, i) => { s += fgR(160, 212 + i * 26, 90, 26, '#EEE', '#CFCFCF') + fgT(168, 230 + i * 26, l, { s: 12, w: 700 }); });
  cols.forEach((c, k) => { const x = 250 + k * 200; [c[0], c[1], c[2], '', c[4]].forEach((v, i) => { s += fgR(x, 212 + i * 26, 200, 26, '#fff', '#CFCFCF') + fgT(x + 8, 230 + i * 26, v, { s: 12.5, m: i === 4 }); }); s += fgR(x + 90, 292, 15, 15, '#fff', '#444') + fgT(x + 92, 304, '✓', { s: 12 }); });
  s += fgN(1, 150, 150) + fgN(2, 700, 226) + fgN(3, 650, 262) + fgN(4, 650, 316) + fgN(5, 50, 66);
  return hFig(s, 'Requête de sélection en <b>Mode Création</b> (schéma). <b>1</b> on ajoute la table ; <b>2</b> on place les champs à afficher dans la grille (double-clic sur le champ) ; <b>3</b> on choisit le tri (Croissant / Décroissant) ; <b>4</b> on écrit la condition dans « Critères » (ici <code>&gt;=10</code>) ; <b>5</b> on clique sur <b>Exécuter !</b> pour voir le résultat.');
};

// 4. Mode SQL
const figSql = () => {
  let s = fgFrame('Gestion_Lycee : Base de données – Requête1', fgTabs.concat(['Création de requête']), 'Création de requête',
    fgBtn(12, 56, 76, 'Exécuter !') + fgBtn(96, 56, 140, 'Affichage ▾ Mode SQL', true), ['Tables', '  Classes', '  Eleves', 'Requêtes', '  Requête1'], 282, 'Mode SQL');
  s += fgR(160, 112, 590, 130, '#fff', '#CFCFCF') + ['SELECT Nom, Moyenne', 'FROM Eleves', 'WHERE Moyenne >= 10', 'ORDER BY Moyenne DESC;'].map((l, i) => fgT(178, 138 + i * 24, l, { s: 14, m: true, c: i === 3 ? '#1E2FA0' : '#222' })).join('');
  s += fgN(1, 120, 66) + fgN(2, 740, 125);
  return hFig(s, '<b>Mode SQL</b> : <b>1</b> Création → Affichage → <b>Mode SQL</b> montre la même requête en texte ; <b>2</b> on peut aussi écrire ou corriger le SQL directement. Les deux modes sont équivalents : modifier l\'un change l\'autre.');
};

// 5. Feuille de données : lire, insérer, modifier, supprimer
const figSheet = () => {
  let s = fgFrame('Gestion_Lycee : Base de données – Eleves', fgTabs, 'Accueil',
    fgBtn(12, 56, 76, 'Affichage') + fgBtn(96, 56, 70, 'Trier') + fgBtn(174, 56, 80, 'Rechercher') + fgBtn(262, 56, 90, 'Supprimer ▾') + fgBtn(360, 56, 60, 'Nouveau'), ['Tables', '  Classes', '  Eleves', 'Requêtes'], 352, 'Mode Feuille de données');
  const head = ['IdEleve', 'Nom', 'Prenom', 'IdClasse', 'Moyenne'], xs = [160, 250, 400, 540, 630];
  head.forEach((h, i) => { s += fgR(xs[i], 112, (xs[i + 1] || 750) - xs[i], 24, '#E9E9E9', '#CFCFCF') + fgT(xs[i] + 8, 129, h, { s: 12.5, w: 700 }); });
  const data = [['1', 'Trabelsi', 'Aya', '1', '15,5'], ['2', 'Gharbi', 'Sami', '1', '9'], ['3', 'Ben Salah', 'Nour', '2', '17']];
  data.forEach((r, i) => { const y = 136 + i * 24; r.forEach((v, k) => { s += fgR(xs[k], y, (xs[k + 1] || 750) - xs[k], 24, i === 1 && k === 4 ? '#FFF6D6' : '#fff', i === 1 && k === 4 ? '#A4373A' : '#DCDCDC') + fgT(xs[k] + 8, y + 17, v, { s: 12.5 }); }); });
  s += fgR(160, 208, 590, 24, '#F7FFF0', '#7CB342') + fgT(166, 225, '*', { s: 14, w: 700 }) + fgT(258, 225, '(NuméroAuto)', { s: 11, c: '#888' }) + fgT(410, 225, 'Nouvel élève…', { s: 12, c: '#7CB342' });
  s += fgR(160, 244, 590, 78, '#fff', '#CFCFCF') + fgT(172, 264, 'Lire : la feuille de données affiche les lignes (ou une requête SELECT).', { s: 12 }) + fgT(172, 284, 'Insérer : taper dans la ligne vide marquée *.', { s: 12 }) + fgT(172, 304, 'Modifier : cliquer dans une cellule et changer la valeur.  Supprimer : sélectionner la ligne puis Suppr.', { s: 12 });
  s += fgN(1, 150, 160) + fgN(2, 140, 220) + fgN(3, 680, 158) + fgN(4, 270, 66);
  return hFig(s, '<b>Feuille de données</b> d\'une table (double-clic sur la table dans le volet de gauche). <b>1</b> <b>lire</b> les enregistrements ; <b>2</b> <b>insérer</b> dans la dernière ligne vide (<b>*</b>) ; <b>3</b> <b>modifier</b> une cellule (ici la moyenne de Sami) ; <b>4</b> <b>supprimer</b> la ligne sélectionnée (Accueil → Supprimer, ou la touche Suppr).');
};

// 6. Requête action : mise à jour
const figUpdate = () => {
  let s = fgFrame('Gestion_Lycee : Base de données – Requête2', fgTabs.concat(['Création de requête']), 'Création de requête',
    fgBtn(12, 56, 76, 'Exécuter !', true) + fgBtn(96, 56, 100, 'Mise à jour', true) + fgBtn(204, 56, 70, 'Ajout') + fgBtn(282, 56, 90, 'Suppression'), ['Tables', '  Produits', 'Requêtes', '  Requête2'], 352, 'Mode Création');
  s += fgR(160, 112, 300, 86, '#fff', '#CFCFCF') + fgR(172, 118, 120, 74, '#fff', '#555') + fgR(172, 118, 120, 20, '#A4373A') + fgT(232, 133, 'Produits', { s: 12, a: 'middle', c: '#fff', w: 700 }) + ['Nom', 'Prix', 'Stock', 'Categorie'].map((f, i) => fgT(180, 152 + i * 13, f, { s: 11 })).join('');
  ['Champ :', 'Table :', 'Mise à jour à :', 'Critères :'].forEach((l, i) => { s += fgR(160, 206 + i * 28, 110, 28, '#EEE', '#CFCFCF') + fgT(166, 225 + i * 28, l, { s: 12, w: 700 }); });
  [['Prix', 'Produits', '[Prix]*1,1', ''], ['Categorie', 'Produits', '', '"Boisson"']].forEach((c, k) => { const x = 270 + k * 220; c.forEach((v, i) => { s += fgR(x, 206 + i * 28, 220, 28, '#fff', '#CFCFCF') + fgT(x + 8, 225 + i * 28, v, { s: 12.5, m: i >= 2 }); }); });
  s += fgR(470, 112, 280, 82, '#fff', '#888', 3) + fgT(480, 132, 'Microsoft Access', { s: 12, w: 700 }) + fgT(480, 154, 'Vous allez mettre à jour 2 lignes.', { s: 12 }) + fgT(480, 172, 'Voulez-vous continuer ?', { s: 12 });
  s += fgN(1, 100, 66) + fgN(2, 150, 232) + fgN(3, 760 - 20, 230) + fgN(4, 740, 126);
  return hFig(s, 'Requête <b>action</b> de mise à jour. <b>1</b> choisir le type : <b>Mise à jour</b> (ou Ajout, Suppression) ; <b>2</b> « Mise à jour à » : la nouvelle valeur (<code>[Prix]*1,1</code>) ; <b>3</b> « Critères » : <b>toujours</b> une condition pour ne toucher que les bonnes lignes ; <b>4</b> Access annonce le <b>nombre de lignes</b> concernées : vérifier avant de répondre Oui.');
};

// 7. Importation Excel
const figImport = () => {
  let s = fgFrame('Gestion_Lycee : Base de données', fgTabs, 'Données externes',
    fgBtn(12, 56, 70, 'Excel', true) + fgBtn(90, 56, 100, 'Fichier texte') + fgBtn(198, 56, 60, 'XML') + fgBtn(266, 56, 70, 'Access'), ['Tables', '  Eleves', 'Requêtes'], 352);
  s += fgR(180, 116, 560, 200, '#fff', '#888', 3) + fgT(194, 138, 'Importer des objets ou lier à des données dans un classeur Excel', { s: 12.5, w: 700 }) + fgR(194, 156, 16, 16, '#fff', '#444') + fgR(197, 159, 10, 10, '#A4373A') + fgT(218, 169, 'Importer les données source dans une nouvelle table de la base de données actuelle', { s: 11.5 }) + fgR(194, 182, 16, 16, '#fff', '#444') + fgT(218, 195, 'Ajouter une copie des enregistrements à la table', { s: 11.5, c: '#777' }) + fgR(194, 208, 16, 16, '#fff', '#444') + fgT(218, 221, 'Lier à la source de données en créant une table liée', { s: 11.5, c: '#777' });
  s += fgR(194, 238, 16, 16, '#fff', '#444') + fgT(197, 251, '✓', { s: 13, c: '#A4373A', w: 700 }) + fgT(218, 251, 'La première ligne contient les en-têtes de colonnes', { s: 11.5, w: 700 }) + fgT(194, 276, 'Ensuite : vérifier le type de chaque champ, choisir la clé primaire, nommer la table.', { s: 11.5 });
  s += fgN(1, 78, 56) + fgN(2, 180, 164) + fgN(3, 180, 246);
  return hFig(s, 'Importation d\'un classeur Excel (Données externes → Nouvelle source de données → Fichier → Excel). <b>1</b> choisir <b>Excel</b> (ou Fichier texte pour un CSV) ; <b>2</b> « Importer les données source dans une nouvelle table » ; <b>3</b> cocher « <b>La première ligne contient les en-têtes</b> ».');
};

// Jeu d'essai pour les requêtes vérifiées de ces chapitres
const ACC_T = "CREATE TABLE Classes (IdClasse INTEGER PRIMARY KEY, Libelle TEXT); CREATE TABLE Eleves (IdEleve INTEGER PRIMARY KEY, Nom TEXT, IdClasse INTEGER, Moyenne REAL); INSERT INTO Classes VALUES (1,'4 Eco 1'),(2,'4 Eco 2'); INSERT INTO Eleves VALUES (1,'Aya',1,15.5),(2,'Sami',1,9.0),(3,'Nour',2,17.0),(4,'Karim',2,12.5),(5,'Lina',1,13.0);";

// 0. Capture réelle d'Access : table vide en Mode Feuille de données
const figReal = () => {
  const N = (n, x, y) => fgN(n, x, y);
  const svg = '<svg viewBox="0 0 1100 ' + ACC_REAL_H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Capture d\'écran de Microsoft Access : une table vide en Mode Feuille de données"><image href="' + ACC_REAL + '" width="1100" height="' + ACC_REAL_H + '"/>' +
    N(1, 10, 40) + N(2, 130, 84) + N(3, 322, 118) + N(4, 360, 134) + N(5, 125, 163) + N(6, 318, 50) + N(7, 112, 548) + N(8, 400, 541);
  return hFig(svg, '<b>Capture réelle</b> d\'Access (Microsoft 365, thème sombre) : une <b>table vide</b> en Mode Feuille de données. <b>1</b> bouton <b>Affichage</b> : passer en Mode Création ou Feuille de données ; <b>2</b> onglet <b>Champs</b> : les boutons <b>Texte court</b>, <b>Nombre</b>, <b>Monétaire</b>, <b>Date et heure</b> et <b>Oui/Non</b> ajoutent un champ du bon type ; <b>3</b> « <b>Cliquer pour ajouter</b> » : un nouveau champ ; <b>4</b> la ligne <b>(Nouv.)</b> marquée d\'une étoile : le prochain enregistrement, à saisir ici ; <b>5</b> volet de navigation : <b>Table1</b> (double-clic pour l\'ouvrir, clic droit pour renommer ou supprimer) ; <b>6</b> bouton <b>Supprimer</b> (grisé tant qu\'aucun champ n\'est sélectionné) ; <b>7</b> la barre d\'état indique le mode en cours ; <b>8</b> navigation entre enregistrements (« 1 sur 1 »).');
};

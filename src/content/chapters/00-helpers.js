// Contenu détaillé des chapitres : un fichier par groupe de chapitres, chacun appelle Z('id', {...}).
// Ces fichiers sont assemblés par scripts/build-catalog.cjs (même portée : les noms ci-dessous ne doivent pas être redéfinis).
const CHAPTERS = {};
const hE = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Deux blocs de code côte à côte : algorithme et Python
const hD = (algo, py, cap) => '<div class="dual"><figure><figcaption>' + ((cap && cap[0]) || 'Algorithme') + '</figcaption><pre>' + hE(algo) + '</pre></figure><figure><figcaption>' + ((cap && cap[1]) || 'Python') + '</figcaption><pre>' + hE(py) + '</pre></figure></div>';
const hC = code => '<pre>' + hE(code) + '</pre>';
const hP = (...t) => t.map(x => '<p>' + x + '</p>').join('');
const hUL = (...i) => '<ul>' + i.map(x => '<li>' + x + '</li>').join('') + '</ul>';
const hOL = (...i) => '<ol>' + i.map(x => '<li>' + x + '</li>').join('') + '</ol>';
const hTR = (head, rows) => '<table class="trace"><thead><tr>' + head.map(h => '<th>' + hE(h) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + hE(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
// Un exercice : niveau, énoncé, correction en algorithme, correction en Python, options (io, test, kind, t1, t2…)
const hX = (lvl, q, algo, py, o) => Object.assign({ lvl, q, algo, py }, o || {});
const Z = (id, o) => { CHAPTERS[id] = o; };
// Tableau simple (types, opérateurs…)
const hT = (head, rows) => '<table><thead><tr>' + head.map(h => '<th>' + hE(h) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table>';

// ---- Fiches de révision ----------------------------------------------------------------------------------------
// Une fiche = des sections numérotées (titre + HTML) et une liste de pièges. Y('id', { sections:[S(titre, html)…], pieges:[…] }).
// hEx(expr, résultat, initialisation) affiche « expr → résultat » ET enregistre le test : le vérificateur exécute chaque exemple en Python.
const FICHES = {};
let CKcur = [];
const Fsec = (h, html) => ({ h, html });
const hEx = (expr, res, setup) => { CKcur.push([setup || '', expr, res]); return '<code>' + hE(expr) + '</code> → <code>' + hE(res) + '</code>'; };
const Y = (id, o) => { o.check = CKcur; CKcur = []; FICHES[id] = o; };
// Tableau de correspondance : en-têtes + lignes de cellules déjà en HTML, première colonne en gras (syntaxe) possible via <code>
const hCode = c => '<code>' + hE(c) + '</code>';

// Deux blocs côte à côte (algorithme / Python) dont le Python est vérifié (syntaxe) par scripts/verify-exercises.cjs
const hDF = (algo, py, cap) => { CKcur.push(['', '__compile__', py]); return hD(algo, py, cap); };
const hPy = py => { CKcur.push(['', '__compile__', py]); return hC(py); };
const hBox = t => '<div class="box">' + t + '</div>';

// Requête SQL affichée en bloc de code ET exécutée sur SQLite (setup = création des tables, expect = lignes attendues du dernier SELECT)
const hQ = (sql, setup, expect) => { CKcur.push(['', '__sql__', JSON.stringify({ setup, sql, expect })]); return hC(sql); };

// Vérification cachée (non affichée à l'élève)
const hCk = (expr, res, setup) => { CKcur.push([setup || '', expr, res]); return ''; };

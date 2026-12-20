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

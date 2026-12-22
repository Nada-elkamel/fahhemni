// Génère le catalogue public (public/js/catalog.js) et le contenu protégé (supabase/seed_part_*.sql)
// à partir des fichiers de src/content. À relancer après chaque modification du contenu :  node scripts/build-catalog.cjs
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const chapDir = path.join(root, 'src/content/chapters');
const files = ['data.js', 'curriculum.js', 'curriculum2.js'].map(f => path.join(root, 'src/content', f))
  .concat(fs.readdirSync(chapDir).filter(f => f.endsWith('.js')).sort().map(f => path.join(chapDir, f)));
const code = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');
const M = new Function(code + ';return {LESSONS,TOC,LEVELS,SECTIONS,CHAPTERS,FICHES};')();
module.exports = { M };
if (require.main !== module) return;

const catalog = M.LESSONS.map(l => ({
  id: l.id,
  title: l.title,
  chapter: l.chapter,
  min: l.min,
  nBlocks: l.blocks.length,
  exLevels: l.ex.map(e => e.lvl),
}));

const locate = `function locate(id){let r=null;for(const k in TOC){const e=TOC[k].find(x=>x.id===id);if(!e)continue;if(!r||(r.rev&&!e.rev)||(r.rev===!!e.rev&&k.endsWith('|info')&&!r.k.endsWith('|info')))r={k,rev:!!e.rev}}return r?r.k.split('|'):['3','info']}`;

const js = [
  '// Fichier généré par scripts/build-catalog.cjs. Ne pas modifier à la main.',
  '// Il ne contient que les titres et la structure du programme : le contenu des cours est dans Supabase.',
  'const LEVELS=' + JSON.stringify(M.LEVELS) + ';',
  'const SECTIONS=' + JSON.stringify(M.SECTIONS) + ';',
  'const LESSONS=' + JSON.stringify(catalog) + ';',
  'const TOC=' + JSON.stringify(M.TOC) + ';',
  'const byId=id=>LESSONS.find(l=>l.id===id);',
  locate,
  '',
].join('\n');
fs.writeFileSync(path.join(root, 'public/js/catalog.js'), js);

// Contenu protégé : un fichier SQL par groupe de cours (le copier-coller reste léger). Les champs de test ne sont jamais publiés.
const clean = e => {
  const o = { lvl: e.lvl, q: e.q };
  for (const k of ['algo', 'py', 'a', 't1', 't2']) if (e[k] != null) o[k] = e[k];
  return o;
};
const tag = '$fh$';
const stmts = M.LESSONS.map(l => {
  const content = JSON.stringify({ blocks: l.blocks, fiche: { sections: l.fiche.sections, pieges: l.fiche.pieges }, ex: l.ex.map(clean), py: l.py || null });
  if (content.includes(tag)) throw new Error('Séquence interdite dans ' + l.id);
  const classes = Object.keys(M.TOC).filter(k => M.TOC[k].some(e => e.id === l.id));
  return "insert into public.lessons (id, content, classes) values ('" + l.id + "', " + tag + content + tag + "::jsonb, array['" + classes.join("','") + "'])\n" +
    'on conflict (id) do update set content = excluded.content, classes = excluded.classes;\n';
});
// Parties de 90 Ko environ au maximum (le SQL Editor de Supabase supporte mal les très gros collages)
const LIMIT = 115 * 1024;
const groups = [[]];
let cur = 0;
for (const st of stmts) {
  if (cur + st.length > LIMIT && groups[groups.length - 1].length) { groups.push([]); cur = 0; }
  groups[groups.length - 1].push(st); cur += st.length;
}
const PARTS = groups.length;
for (const f of fs.readdirSync(path.join(root, 'supabase'))) if (/^seed_(part_\d+|lessons)\.sql$/.test(f)) fs.unlinkSync(path.join(root, 'supabase', f));
for (let p = 0; p < PARTS; p++) {
  let sql = '-- Fichier généré par scripts/build-catalog.cjs : contenu des cours, partie ' + (p + 1) + ' sur ' + PARTS + '. À exécuter dans Supabase > SQL Editor (les ' + PARTS + ' parties, dans l\'ordre).\n';
  sql += groups[p].join('');
  if (p === PARTS - 1) {
    sql += '-- Supprime les cours qui ne font plus partie du programme\n';
    sql += "delete from public.lessons where id not in (" + M.LESSONS.map(l => "'" + l.id + "'").join(', ') + ');\n';
  }
  fs.writeFileSync(path.join(root, 'supabase/seed_part_' + (p + 1) + '.sql'), sql);
}
const sizes = fs.readdirSync(path.join(root, 'supabase')).filter(f => f.startsWith('seed_part_')).map(f => f + ' ' + Math.round(fs.statSync(path.join(root, 'supabase', f)).size / 1024) + ' Ko');
console.log(catalog.length + ' leçons ; catalog.js ' + js.length + ' octets ; ' + sizes.join(', '));

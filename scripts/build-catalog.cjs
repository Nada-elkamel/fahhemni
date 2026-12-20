// Génère le catalogue public (public/js/catalog.js) et le contenu protégé (supabase/seed_lessons.sql)
// à partir des fichiers de src/content. À relancer après chaque modification du contenu :  node scripts/build-catalog.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const code = ['data.js', 'curriculum.js', 'curriculum2.js']
  .map(f => fs.readFileSync(path.join(root, 'src/content', f), 'utf8'))
  .join('\n');
const M = new Function(code + ';return {LESSONS,TOC,LEVELS,SECTIONS};')();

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
  '// Fichier généré par scripts/build-catalog.js. Ne pas modifier à la main.',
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

const tag = '$fh$';
let sql = '-- Fichier généré par scripts/build-catalog.js : contenu des cours (lisible seulement par les abonnés, voir schema.sql).\n';
for (const l of M.LESSONS) {
  const content = JSON.stringify({ blocks: l.blocks, fiche: l.fiche, ex: l.ex, py: l.py || null });
  if (content.includes(tag)) throw new Error('Séquence interdite dans ' + l.id);
  const classes = Object.keys(M.TOC).filter(k => M.TOC[k].some(e => e.id === l.id));
  sql += "insert into public.lessons (id, content, classes) values ('" + l.id + "', " + tag + content + tag + "::jsonb, array['" + classes.join("','") + "'])\n";
  sql += 'on conflict (id) do update set content = excluded.content, classes = excluded.classes;\n';
}
fs.writeFileSync(path.join(root, 'supabase/seed_lessons.sql'), sql);
console.log(catalog.length + ' leçons ; catalog.js ' + js.length + ' octets ; seed ' + sql.length + ' octets');

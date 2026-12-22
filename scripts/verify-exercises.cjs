// Vérifie les corrections des exercices en les EXÉCUTANT :  node scripts/verify-exercises.cjs [id-du-chapitre]
// Variable d'environnement PYTHON : interpréteur à utiliser (doit avoir pandas et matplotlib pour les chapitres Pandas).
// Modes de test d'un exercice : io (entrées/sorties d'un programme), test (code Python avec assert),
// check:'compile' (syntaxe seulement), kind:'sql' (requêtes exécutées sur SQLite avec un jeu d'essai).
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { M } = require('./build-catalog.cjs');
const PY = process.env.PYTHON || 'python3';
const only = process.argv[2];
const wrapper = `import builtins, sys
_i = builtins.input
builtins.input = lambda prompt="": _i()
exec(compile(open(sys.argv[1], encoding="utf8").read(), sys.argv[1], "exec"))
`;
const sqlRunner = `import sqlite3, sys, json
j = json.load(sys.stdin)
db = sqlite3.connect(":memory:")
db.executescript(j["setup"])
rows = None
for st in [s for s in j["sql"].split(";") if s.strip()]:
    cur = db.execute(st)
    if cur.description: rows = [list(r) for r in cur.fetchall()]
if j.get("expect") is not None and rows != j["expect"]:
    print("obtenu :", rows, "attendu :", j["expect"]); sys.exit(1)
`;
const norm = t => t.split('\n').map(l => l.replace(/\s+$/, '')).join('\n').trim();
let total = 0, fails = 0, skipped = 0;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fh-ex-'));
fs.writeFileSync(path.join(dir, '_wrap.py'), wrapper);
fs.writeFileSync(path.join(dir, '_sql.py'), sqlRunner);
for (const l of M.LESSONS) {
  if (only && l.id !== only) continue;
  l.ex.forEach((e, k) => {
    const label = l.id + ' exercice ' + (k + 1);
    if (!e.py && e.kind !== 'sql') { skipped++; return; }
    total++;
    const work = path.join(dir, 'w'); fs.rmSync(work, { recursive: true, force: true }); fs.mkdirSync(work);
    let ok = true, msg = '';
    if (e.kind === 'sql') {
      const r = spawnSync(PY, ['-I', path.join(dir, '_sql.py')], { input: JSON.stringify({ setup: e.setup, sql: e.py, expect: e.expect }), encoding: 'utf8', cwd: work });
      ok = r.status === 0; msg = (r.stdout + r.stderr).trim();
    } else if (e.check === 'compile') {
      fs.writeFileSync(path.join(work, 'sol.py'), e.py);
      const r = spawnSync(PY, ['-I', '-m', 'py_compile', 'sol.py'], { encoding: 'utf8', cwd: work });
      ok = r.status === 0; msg = r.stderr.trim();
    } else if (e.io) {
      fs.writeFileSync(path.join(work, 'sol.py'), e.py);
      for (const [input, expected] of e.io) {
        const r = spawnSync(PY, ['-I', path.join(dir, '_wrap.py'), 'sol.py'], { input, encoding: 'utf8', cwd: work, timeout: 20000 });
        if (r.status !== 0 || norm(r.stdout) !== norm(expected)) { ok = false; msg = 'entrée ' + JSON.stringify(input) + '\nobtenu :\n' + (r.stdout + r.stderr).trim() + '\nattendu :\n' + expected.trim(); break; }
      }
    } else if (e.test) {
      fs.writeFileSync(path.join(work, 'sol.py'), e.py + '\n\n' + e.test + '\n');
      const r = spawnSync(PY, ['-I', 'sol.py'], { encoding: 'utf8', cwd: work, timeout: 30000, env: Object.assign({}, process.env, { MPLBACKEND: 'Agg' }) });
      ok = r.status === 0; msg = (r.stdout + r.stderr).trim();
    } else { ok = false; msg = 'aucun test défini'; }
    if (!ok) { fails++; console.log('ÉCHEC', label, '\n' + msg.split('\n').slice(-12).join('\n') + '\n'); }
  });
}
// Exemples des fiches de révision : chaque « expression → résultat » est évalué en Python
const ckRunner = `import json, sys
bad = 0
for setup, expr, exp in json.load(sys.stdin):
    ns = {}
    if expr == "__sql__":
        import sqlite3
        j = json.loads(exp)
        db = sqlite3.connect(":memory:")
        try:
            db.executescript(j["setup"])
            rows = None
            for st in [x for x in j["sql"].split(";") if x.strip()]:
                cur = db.execute(st)
                if cur.description: rows = [list(r) for r in cur.fetchall()]
            if j.get("expect") is not None and rows != j["expect"]:
                bad += 1; print("SQL :", j["sql"][:60], "=>", rows, "attendu", j["expect"])
        except Exception as e:
            bad += 1; print("SQL ERREUR :", j["sql"][:60], e)
        continue
    if expr == "__compile__":
        try: compile(exp, "fiche", "exec")
        except SyntaxError as e:
            bad += 1; print("SYNTAXE :", e.msg, "ligne", e.lineno, "dans :", exp[:60])
        continue
    try:
        exec(setup, ns)
        got = eval(expr, ns)
        want = eval(exp, ns)
        if got != want:
            bad += 1; print("ÉCART :", expr, "=>", repr(got), "attendu", repr(want))
    except Exception as e:
        bad += 1; print("ERREUR :", expr, "=>", e)
sys.exit(1 if bad else 0)
`;
fs.writeFileSync(path.join(dir, '_ck.py'), ckRunner);
let fiches = 0;
for (const l of M.LESSONS) {
  if (only && l.id !== only) continue;
  const tests = (l.fiche && l.fiche.check) || [];
  if (!tests.length) continue;
  fiches += tests.length; total++;
  const r = spawnSync(PY, ['-I', path.join(dir, '_ck.py')], { input: JSON.stringify(tests), encoding: 'utf8', cwd: dir, timeout: 30000 });
  if (r.status !== 0) { fails++; console.log('ÉCHEC fiche', l.id, '\n' + (r.stdout + r.stderr).trim().split('\n').slice(-12).join('\n') + '\n'); }
}
if (fiches) console.log(fiches + ' exemples de fiches vérifiés');
fs.rmSync(dir, { recursive: true, force: true });
console.log(total + ' corrections exécutées, ' + fails + ' échec(s)' + (skipped ? ', ' + skipped + ' sans code ignorées' : ''));
process.exit(fails ? 1 : 0);

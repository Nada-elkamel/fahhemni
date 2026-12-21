// Teste la fonction notify-admin sans Deno : on simule Deno, le réseau et le serveur d'e-mails.
import assert from 'node:assert/strict';
import fs from 'node:fs';
let code = fs.readFileSync(new URL('../supabase/functions/notify-admin/index.ts', import.meta.url), 'utf8');
code = code.replace(/import \{ SMTPClient \} from "[^"]+";/, 'const SMTPClient = globalThis.__SMTP;');
const secrets = { WEBHOOK_SECRET: 's3cret', ADMIN_EMAIL: 'admin@test.tn', SMTP_USER: 'envoi@gmail.com', SMTP_PASS: 'x', SUPABASE_URL: 'https://sb.test', SUPABASE_SERVICE_ROLE_KEY: 'srv', SITE_URL: 'https://site.test/' };
let handler; const sent = []; let smtpFail = false, profileFail = false;
globalThis.__SMTP = class { constructor(o) { this.o = o; } async send(m) { if (smtpFail) throw new Error('smtp'); sent.push({ ...m, conn: this.o }); } async close() {} };
globalThis.fetch = async (url) => {
  if (profileFail) throw new Error('réseau');
  assert.match(url, /\/rest\/v1\/profiles\?user_id=eq\.u1/);
  return new Response(JSON.stringify([{ first_name: 'Aya', last_name: 'Trabelsi', phone: '55111222', level: '4', section: 'eco' }]));
};
new Function('Deno', code)({ env: { get: (k) => secrets[k] }, serve: (h) => { handler = h; } });
const H = { 'x-webhook-secret': 's3cret' };
const call = (method, headers, body) => handler(new Request('https://fn.test/', { method, headers, body: body && JSON.stringify(body) }));
const ev = (o = {}) => ({ type: 'INSERT', table: 'payments', record: { id: 'p1', user_id: 'u1', email: 'aya@test.tn', plan: 'annual', amount_millimes: 100000, ...o } });

assert.equal((await call('GET', H)).status, 405, 'GET refusé');
let rr = await call('POST', {}, ev());
assert.equal(rr.status, 401, 'sans secret refusé'); assert.match(await rr.text(), /absent/);
rr = await call('POST', { 'x-webhook-secret': 'faux' }, ev());
assert.equal(rr.status, 401, 'mauvais secret refusé'); assert.match(await rr.text(), /différente/);
assert.equal((await call('POST', { 'x-webhook-secret': '  s3cret \n' }, ev())).status, 200, 'espaces autour du secret tolérés');
sent.length = 0;
secrets.WEBHOOK_SECRET = ' s3cret ';
assert.equal((await call('POST', H, ev())).status, 200, 'espaces dans le secret de la fonction tolérés');
secrets.WEBHOOK_SECRET = '';
rr = await call('POST', H, ev());
assert.equal(rr.status, 500, 'secret non défini côté fonction : erreur claire'); assert.match(await rr.text(), /WEBHOOK_SECRET/);
secrets.WEBHOOK_SECRET = 's3cret';
sent.length = 0;
assert.equal(sent.length, 0, 'aucun e-mail sans secret valide');
assert.equal((await call('POST', H, { type: 'UPDATE', table: 'payments', record: {} })).status, 200);
assert.equal((await call('POST', H, { type: 'INSERT', table: 'autre', record: {} })).status, 200);
assert.equal(sent.length, 0, 'événements ignorés : pas d\'e-mail');

let r = await call('POST', H, ev());
assert.equal(r.status, 200); assert.equal(sent.length, 1);
const m = sent[0];
assert.equal(m.to, 'admin@test.tn'); assert.equal(m.conn.connection.hostname, 'smtp.gmail.com');
assert.match(m.subject, /Aya Trabelsi \(Annuel, 100 DT\)/);
for (const t of ['55111222', 'aya@test.tn', 'Bac · Économie et gestion', 'https://site.test/admin.html']) { assert.ok(m.content.includes(t), 'texte : ' + t); assert.ok(m.html.includes(t), 'html : ' + t); }

profileFail = true; sent.length = 0;
r = await call('POST', H, ev({ plan: 'monthly', amount_millimes: 30000 }));
assert.equal(r.status, 200); assert.match(sent[0].subject, /aya@test\.tn \(Mensuel, 30 DT\)/, 'sans profil : l\'e-mail part quand même');
assert.ok(sent[0].content.includes('Non choisie'));
profileFail = false;

// code injecté dans un nom : jamais interprété dans l'e-mail HTML
globalThis.fetch = async () => new Response(JSON.stringify([{ first_name: '<script>alert(1)</script>', last_name: '"><img src=x>', phone: '1', level: '3', section: 'info' }]));
sent.length = 0; await call('POST', H, ev());
assert.ok(!sent[0].html.includes('<script>') && !sent[0].html.includes('<img'), 'HTML échappé');

// e-mail à l'élève : reçu validé / refusé
const up = (status, extra = {}) => ({ type: 'UPDATE', table: 'payments', old_record: { status: 'pending' }, record: { id: 'p1', user_id: 'u1', email: 'aya@test.tn', plan: 'monthly', status, ...extra } });
globalThis.fetch = async () => new Response(JSON.stringify([{ first_name: 'Aya' }]));
sent.length = 0;
assert.equal((await call('POST', H, up('paid'))).status, 200);
assert.equal(sent.length, 1); assert.equal(sent[0].to, 'aya@test.tn');
assert.match(sent[0].subject, /activé/); assert.ok(sent[0].content.includes('Bonjour Aya') && sent[0].content.includes('https://site.test/app.html'));
sent.length = 0;
await call('POST', H, up('rejected', { admin_note: 'Montant <b>faux</b>' }));
assert.equal(sent.length, 1); assert.match(sent[0].subject, /pas pu être validé/);
assert.ok(sent[0].content.includes('Montant <b>faux</b>') && !sent[0].html.includes('<b>faux</b>'), 'motif échappé dans le HTML');
sent.length = 0;
await call('POST', H, { ...up('paid'), old_record: { status: 'paid' } });   // pas de changement de statut
await call('POST', H, up('pending'));
assert.equal(sent.length, 0, 'aucun e-mail sans passage de pending à paid/rejected');

// e-mail de fin d'essai gratuit
sent.length = 0;
assert.equal((await call('POST', H, { type: 'TRIAL_END', table: 'trial', record: { email: 'aya@test.tn', first_name: 'Aya' } })).status, 200);
assert.equal(sent.length, 1); assert.equal(sent[0].to, 'aya@test.tn');
assert.match(sent[0].subject, /essai gratuit/); assert.ok(sent[0].content.includes('Bonjour Aya') && sent[0].content.includes('30 DT') && sent[0].content.includes('100 DT') && sent[0].content.includes('https://site.test/#tarifs'));
sent.length = 0;
assert.equal((await call('POST', {}, { type: 'TRIAL_END', table: 'trial', record: { email: 'x@y.tn' } })).status, 401);
assert.equal(sent.length, 0, 'fin d\'essai : secret obligatoire');

smtpFail = true;
assert.equal((await call('POST', H, up('paid'))).status, 500, 'échec d\'envoi à l\'élève : erreur claire');
assert.equal((await call('POST', H, ev())).status, 500, 'échec d\'envoi : erreur claire');
console.log('Tous les tests de notify-admin passent');

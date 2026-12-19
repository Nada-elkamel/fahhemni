// Teste les fonctions Cloudflare avec de faux Supabase et Flouci : node test/functions.test.mjs
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { onRequestPost as checkout } from '../functions/api/checkout.js';
import { onRequestPost as webhook } from '../functions/api/flouci-webhook.js';

const env = {
  SUPABASE_URL: 'https://sb.test', SUPABASE_ANON_KEY: 'anon', SUPABASE_SERVICE_ROLE_KEY: 'service',
  FLOUCI_PUBLIC_KEY: 'pub', FLOUCI_PRIVATE_KEY: 'priv-secret', SITE_URL: 'https://fahhemni.pages.dev',
};
const calls = [];
let flouciOk = true, verifyStatus = 'SUCCESS', verifyAmount = 100000, rpcFail = false;
globalThis.fetch = async (url, opt = {}) => {
  const body = opt.body ? JSON.parse(opt.body) : null;
  calls.push({ url, method: opt.method || 'GET', headers: opt.headers, body });
  const R = (o, s = 200) => new Response(JSON.stringify(o), { status: s });
  if (url === 'https://sb.test/auth/v1/user') return opt.headers.Authorization === 'Bearer good' ? R({ id: 'u1', email: 'a@b.tn' }) : R({}, 401);
  if (url === 'https://sb.test/rest/v1/payments' && opt.method === 'POST') return R([{ id: 'order-1' }], 201);
  if (url.startsWith('https://sb.test/rest/v1/payments?')) return new Response(null, { status: 204 });
  if (url === 'https://developers.flouci.com/api/v2/generate_payment')
    return flouciOk ? R({ result: { success: true, payment_id: 'PAY123456', link: 'https://checkout.flouci.com/x/PAY123456' } }) : R({ result: { status: 400 } }, 400);
  if (url === 'https://developers.flouci.com/api/v2/verify_payment/PAY123456')
    return R({ success: true, result: { status: verifyStatus, amount: verifyAmount } });
  if (url === 'https://sb.test/rest/v1/rpc/activate_payment') return rpcFail ? R({ message: 'x' }, 400) : R('2027-01-01T00:00:00Z');
  throw new Error('appel inattendu ' + url);
};

const req = (plan, token) => new Request('https://x/api/checkout', { method: 'POST', headers: { Authorization: token ? 'Bearer ' + token : '' }, body: JSON.stringify({ plan }) });

// --- checkout
let r = await checkout({ request: req('annual', null), env });
assert.equal(r.status, 401, 'refus sans connexion');
r = await checkout({ request: req('gratuit', 'good'), env });
assert.equal(r.status, 400, 'offre inconnue');

calls.length = 0;
r = await checkout({ request: new Request('https://x', { method: 'POST', headers: { Authorization: 'Bearer good' }, body: JSON.stringify({ plan: 'annual', amount: 1 }) }), env });
assert.equal(r.status, 200);
assert.deepEqual(await r.json(), { payUrl: 'https://checkout.flouci.com/x/PAY123456' });
const gen = calls.find(c => c.url.endsWith('/generate_payment'));
assert.equal(gen.body.amount, '100000', 'prix imposé par le serveur, pas par le client');
assert.equal(gen.body.developer_tracking_id, 'order-1');
assert.equal(gen.body.accept_card, true);
assert.equal(gen.body.webhook_version, 2);
assert.equal(gen.body.webhook, 'https://fahhemni.pages.dev/api/flouci-webhook');
assert.equal(gen.body.success_link, 'https://fahhemni.pages.dev/app.html?paiement=ok');
assert.equal(gen.headers.Authorization, 'Bearer pub:priv-secret');
assert.ok(calls.some(c => c.method === 'PATCH' && c.body.provider_ref === 'PAY123456'));

calls.length = 0;
await checkout({ request: req('monthly', 'good'), env });
assert.equal(calls.find(c => c.url.endsWith('/generate_payment')).body.amount, '30000');

flouciOk = false; calls.length = 0;
r = await checkout({ request: req('monthly', 'good'), env });
assert.equal(r.status, 502);
assert.ok(calls.some(c => c.method === 'PATCH' && c.body.status === 'failed'));
flouciOk = true;

// --- webhook
const sign = (raw, t = Math.floor(Date.now() / 1000), key = env.FLOUCI_PRIVATE_KEY) =>
  `t=${t},v1=` + crypto.createHmac('sha256', key).update(`${t}.${raw}`).digest('hex');
const wh = (event, opts = {}) => {
  const raw = JSON.stringify({ event, payment_id: opts.id || 'PAY123456', amount: 100000, currency: 'TND' });
  return webhook({ request: new Request('https://x/api/flouci-webhook', { method: 'POST', headers: { 'X-Flouci-Signature': 'sig' in opts ? opts.sig : sign(raw, opts.t, opts.key) }, body: raw }), env });
};
const activated = () => calls.some(c => c.url.endsWith('/rpc/activate_payment'));

calls.length = 0;
assert.equal((await wh('payment.succeeded', { sig: 't=1,v1=abc' })).status, 401, 'signature fausse');
assert.equal((await wh('payment.succeeded', { key: 'mauvaise-cle' })).status, 401, 'signée avec une autre clé');
assert.equal((await wh('payment.succeeded', { t: Math.floor(Date.now() / 1000) - 3600 })).status, 401, 'signature trop ancienne');
assert.equal((await wh('payment.succeeded', { sig: '' })).status, 401, 'sans signature');
assert.ok(!activated(), 'aucune activation sans signature valide');

calls.length = 0;
assert.equal((await wh('payment.succeeded')).status, 200);
const act = calls.find(c => c.url.endsWith('/rpc/activate_payment'));
assert.deepEqual(act.body, { p_ref: 'PAY123456', p_amount: 100000 });
assert.ok(calls.some(c => c.url.endsWith('/verify_payment/PAY123456')), 'vérification auprès de Flouci');

verifyStatus = 'PENDING'; calls.length = 0;
assert.equal((await wh('payment.succeeded')).status, 500, 'non confirmé : Flouci réessaiera');
assert.ok(!activated(), 'pas d\'activation si Flouci ne confirme pas');
verifyStatus = 'SUCCESS';

calls.length = 0;
assert.equal((await wh('payment.failed')).status, 200);
assert.ok(calls.some(c => c.method === 'PATCH' && c.body.status === 'failed'));
assert.ok(!activated());

rpcFail = true;
assert.equal((await wh('payment.succeeded')).status, 500, 'activation impossible : réessai demandé');
rpcFail = false;
assert.equal((await wh('payment.autre')).status, 200);
console.log('Tous les tests passent');

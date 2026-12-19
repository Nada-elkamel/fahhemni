// Teste les fonctions Cloudflare avec de faux Supabase et Konnect : node test/functions.test.mjs
import assert from 'node:assert/strict';
import { onRequestPost as checkout } from '../functions/api/checkout.js';
import { onRequestGet as webhook } from '../functions/api/konnect-webhook.js';

const env = { SUPABASE_URL: 'https://sb.test', SUPABASE_ANON_KEY: 'anon', SUPABASE_SERVICE_ROLE_KEY: 'service',
  KONNECT_BASE_URL: 'https://konnect.test/api/v2', KONNECT_API_KEY: 'kkey', KONNECT_WALLET_ID: 'wallet1', SITE_URL: 'https://fahhemni.pages.dev' };
const calls = [];
let konnectStatus = 'completed', konnectOk = true, rpcFail = false;
globalThis.fetch = async (url, opt = {}) => {
  const body = opt.body ? JSON.parse(opt.body) : null;
  calls.push({ url, method: opt.method || 'GET', headers: opt.headers, body });
  const R = (o, s = 200) => new Response(JSON.stringify(o), { status: s });
  if (url === 'https://sb.test/auth/v1/user') return opt.headers.Authorization === 'Bearer good' ? R({ id: 'u1', email: 'a@b.tn' }) : R({}, 401);
  if (url === 'https://sb.test/rest/v1/payments' && opt.method === 'POST') return R([{ id: 'order-1' }], 201);
  if (url.startsWith('https://sb.test/rest/v1/payments?id=eq.')) return new Response(null, { status: 204 });
  if (url === 'https://konnect.test/api/v2/payments/init-payment') return konnectOk ? R({ payUrl: 'https://pay.test/x', paymentRef: 'REF123456' }) : R({}, 500);
  if (url === 'https://konnect.test/api/v2/payments/REF123456') return R({ payment: { status: konnectStatus } });
  if (url === 'https://sb.test/rest/v1/rpc/activate_payment') return rpcFail ? R({ message: 'x' }, 400) : R('2027-01-01T00:00:00Z');
  throw new Error('appel inattendu ' + url);
};
const req = (plan, token) => new Request('https://x/api/checkout', { method: 'POST', headers: { Authorization: token ? 'Bearer ' + token : '' }, body: JSON.stringify({ plan }) });

// checkout : refus sans connexion
let r = await checkout({ request: req('annual', null), env });
assert.equal(r.status, 401);
// offre inconnue
r = await checkout({ request: req('gratuit', 'good'), env });
assert.equal(r.status, 400);
// cas normal : prix imposé par le serveur
calls.length = 0;
r = await checkout({ request: new Request('https://x', { method: 'POST', headers: { Authorization: 'Bearer good' }, body: JSON.stringify({ plan: 'annual', amount: 1 }) }), env });
assert.equal(r.status, 200);
assert.deepEqual(await r.json(), { payUrl: 'https://pay.test/x' });
const init = calls.find(c => c.url.endsWith('/init-payment'));
assert.equal(init.body.amount, 100000);
assert.equal(init.body.token, 'TND');
assert.equal(init.body.receiverWalletId, 'wallet1');
assert.equal(init.body.orderId, 'order-1');
assert.equal(init.body.webhook, 'https://fahhemni.pages.dev/api/konnect-webhook');
assert.equal(init.headers['x-api-key'], 'kkey');
assert.ok(calls.some(c => c.method === 'PATCH' && c.body.konnect_ref === 'REF123456'));
// mensuel = 30 DT
calls.length = 0;
await checkout({ request: req('monthly', 'good'), env });
assert.equal(calls.find(c => c.url.endsWith('/init-payment')).body.amount, 30000);
// Konnect en panne : paiement marqué échoué
konnectOk = false; calls.length = 0;
r = await checkout({ request: req('monthly', 'good'), env });
assert.equal(r.status, 502);
assert.ok(calls.some(c => c.method === 'PATCH' && c.body.status === 'failed'));
konnectOk = true;

// webhook
const wh = ref => webhook({ request: new Request('https://x/api/konnect-webhook?payment_ref=' + ref), env });
assert.equal((await wh('')).status, 400);
assert.equal((await wh('a b;')).status, 400);
calls.length = 0;
assert.equal((await wh('REF123456')).status, 200);
assert.ok(calls.some(c => c.url.endsWith('/rpc/activate_payment') && c.body.p_ref === 'REF123456'));
konnectStatus = 'pending'; calls.length = 0;
assert.equal((await wh('REF123456')).status, 200);
assert.ok(!calls.some(c => c.url.endsWith('/rpc/activate_payment')), 'pas d\'activation si non payé');
konnectStatus = 'completed'; rpcFail = true;
assert.equal((await wh('REF123456')).status, 500);
console.log('Tous les tests passent');

// POST /api/checkout  { plan: "monthly" | "annual" }
// Vérifie l'élève, crée la ligne de paiement, demande à Flouci une page de paiement et renvoie son adresse.
import { json, sbAuthUser, sbRest } from '../../src/lib/sb.js';

export const FLOUCI_BASE = 'https://developers.flouci.com';

// Les prix sont fixés ici, côté serveur (en millimes : 1 DT = 1000 millimes).
const PLANS = {
  monthly: { amount: 30000 },
  annual: { amount: 100000 },
};

export async function onRequestPost({ request, env }) {
  const user = await sbAuthUser(env, request.headers.get('Authorization'));
  if (!user) return json({ error: 'Connecte-toi pour payer.' }, 401);

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ error: 'Requête invalide.' }, 400);
  }
  const plan = PLANS[body && body.plan];
  if (!plan) return json({ error: 'Offre inconnue.' }, 400);

  const site = String(env.SITE_URL || '').replace(/\/$/, '');
  const rows = await sbRest(env, 'payments', {
    method: 'POST',
    prefer: 'return=representation',
    body: { user_id: user.id, plan: body.plan, amount_millimes: plan.amount },
  });
  const row = rows[0];

  const res = await fetch(FLOUCI_BASE + '/api/v2/generate_payment', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + env.FLOUCI_PUBLIC_KEY + ':' + env.FLOUCI_PRIVATE_KEY,
    },
    body: JSON.stringify({
      amount: String(plan.amount),
      developer_tracking_id: row.id,
      accept_card: true,
      success_link: site + '/app.html?paiement=ok',
      fail_link: site + '/app.html?paiement=echec',
      webhook: site + '/api/flouci-webhook',
      webhook_version: 2,
    }),
  });
  const data = await res.json().catch(() => ({}));
  const result = data && data.result;
  if (!res.ok || !result || result.success !== true || !result.link || !result.payment_id) {
    await sbRest(env, 'payments?id=eq.' + row.id, { method: 'PATCH', body: { status: 'failed' } });
    return json({ error: "Le paiement n'a pas pu démarrer. Réessaie dans un instant." }, 502);
  }
  await sbRest(env, 'payments?id=eq.' + row.id, { method: 'PATCH', body: { provider_ref: result.payment_id } });
  return json({ payUrl: result.link });
}

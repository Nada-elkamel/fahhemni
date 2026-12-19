// POST /api/checkout  { plan: "monthly" | "annual" }
// Vérifie l'élève, crée la ligne de paiement, demande à Konnect une page de paiement et renvoie son adresse.
import { json, sbAuthUser, sbRest } from '../../src/lib/sb.js';

// Les prix sont fixés ici, côté serveur (en millimes : 1 DT = 1000 millimes).
const PLANS = {
  monthly: { amount: 30000, label: 'Abonnement mensuel Fahhemni' },
  annual: { amount: 100000, label: 'Abonnement annuel Fahhemni' },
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

  const res = await fetch(String(env.KONNECT_BASE_URL).replace(/\/$/, '') + '/payments/init-payment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': env.KONNECT_API_KEY },
    body: JSON.stringify({
      receiverWalletId: env.KONNECT_WALLET_ID,
      token: 'TND',
      amount: plan.amount,
      type: 'immediate',
      description: plan.label,
      acceptedPaymentMethods: ['wallet', 'bank_card', 'e-DINAR'],
      lifespan: 30,
      checkoutForm: false,
      addPaymentFeesToAmount: false,
      email: user.email,
      orderId: row.id,
      webhook: site + '/api/konnect-webhook',
      successUrl: site + '/app.html?paiement=ok',
      failUrl: site + '/app.html?paiement=echec',
      theme: 'light',
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.payUrl || !data.paymentRef) {
    await sbRest(env, 'payments?id=eq.' + row.id, { method: 'PATCH', body: { status: 'failed' } });
    return json({ error: "Le paiement n'a pas pu démarrer. Réessaie dans un instant." }, 502);
  }
  await sbRest(env, 'payments?id=eq.' + row.id, { method: 'PATCH', body: { konnect_ref: data.paymentRef } });
  return json({ payUrl: data.payUrl });
}

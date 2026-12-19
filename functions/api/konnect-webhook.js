// GET /api/konnect-webhook?payment_ref=...
// Konnect appelle cette adresse après un paiement. On ne fait pas confiance au paramètre :
// on redemande l'état du paiement à Konnect avec notre clé, puis on active l'abonnement.
import { sbRpc } from '../../src/lib/sb.js';

export async function onRequestGet({ request, env }) {
  const ref = new URL(request.url).searchParams.get('payment_ref');
  if (!ref || !/^[A-Za-z0-9_-]{6,64}$/.test(ref)) return new Response('référence invalide', { status: 400 });

  const res = await fetch(String(env.KONNECT_BASE_URL).replace(/\/$/, '') + '/payments/' + encodeURIComponent(ref), {
    headers: { 'x-api-key': env.KONNECT_API_KEY },
  });
  if (!res.ok) return new Response('vérification impossible', { status: 502 });
  const data = await res.json().catch(() => ({}));
  const payment = data && data.payment;
  if (!payment || payment.status !== 'completed') return new Response('en attente', { status: 200 });

  try {
    await sbRpc(env, 'activate_payment', { p_ref: ref });
  } catch (e) {
    // 500 : Konnect réessaiera plus tard.
    return new Response('activation impossible', { status: 500 });
  }
  return new Response('ok', { status: 200 });
}

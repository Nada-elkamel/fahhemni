// POST /api/flouci-webhook  (webhook_version 2 de Flouci)
// 1. on vérifie la signature HMAC-SHA256 avec la clé privée ;
// 2. on redemande l'état du paiement à Flouci (Verify Payment) ;
// 3. on active l'abonnement seulement si le statut est SUCCESS et si le montant est le bon.
import { sbRest, sbRpc } from '../../src/lib/sb.js';

const FLOUCI_BASE = 'https://developers.flouci.com';
const enc = new TextEncoder();

async function hmacHex(key, message) {
  const k = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', k, enc.encode(message));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function onRequestPost({ request, env }) {
  const raw = await request.text();
  const header = request.headers.get('X-Flouci-Signature') || '';
  const parts = {};
  for (const p of header.split(',')) {
    const i = p.indexOf('=');
    if (i > 0) parts[p.slice(0, i).trim()] = p.slice(i + 1).trim();
  }
  if (!parts.t || !parts.v1) return new Response('signature manquante', { status: 401 });
  if (!(Math.abs(Date.now() / 1000 - Number(parts.t)) <= 300)) return new Response('signature trop ancienne', { status: 401 });
  const expected = await hmacHex(env.FLOUCI_PRIVATE_KEY, parts.t + '.' + raw);
  if (!safeEqual(expected, parts.v1)) return new Response('signature invalide', { status: 401 });

  let ev;
  try {
    ev = JSON.parse(raw);
  } catch (e) {
    return new Response('corps invalide', { status: 400 });
  }
  const id = ev && ev.payment_id;
  if (!id || !/^[A-Za-z0-9_-]{6,64}$/.test(id)) return new Response('référence invalide', { status: 400 });

  if (ev.event === 'payment.failed') {
    await sbRest(env, 'payments?provider_ref=eq.' + encodeURIComponent(id) + '&status=eq.pending', { method: 'PATCH', body: { status: 'failed' } });
    return new Response('ok', { status: 200 });
  }
  if (ev.event !== 'payment.succeeded') return new Response('ignoré', { status: 200 });

  const res = await fetch(FLOUCI_BASE + '/api/v2/verify_payment/' + encodeURIComponent(id), {
    headers: { Authorization: 'Bearer ' + env.FLOUCI_PUBLIC_KEY + ':' + env.FLOUCI_PRIVATE_KEY },
  });
  const data = await res.json().catch(() => ({}));
  // 500 : Flouci réessaiera plus tard.
  if (!res.ok || !data || data.success !== true || !data.result || data.result.status !== 'SUCCESS') {
    return new Response('paiement non confirmé', { status: 500 });
  }
  try {
    await sbRpc(env, 'activate_payment', { p_ref: id, p_amount: Number(data.result.amount) });
  } catch (e) {
    return new Response('activation impossible', { status: 500 });
  }
  return new Response('ok', { status: 200 });
}

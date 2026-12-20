// Page réservée aux administrateurs : vérifier les reçus et ouvrir les abonnements.
FH.mount();
const $a = id => document.getElementById(id);
const dt = t => new Date(t).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const esc = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
let filter = 'pending';
async function load() {
  await FH.ready;
  const sb = FH.sb;
  if (!sb || !FH.user()) { $a('msg').textContent = 'Connecte-toi avec ton compte administrateur.'; return; }
  const adm = await sb.rpc('is_admin');
  if (adm.error) { $a('msg').textContent = "Impossible de vérifier ton rôle (" + adm.error.message + "). Exécute supabase/schema.sql dans Supabase."; return; }
  if (!adm.data) { $a('msg').innerHTML = 'Accès réservé aux administrateurs. Ton compte (' + esc(FH.user().email) + ") n'est pas dans la liste : exécute dans Supabase, SQL Editor, la commande <code>insert into public.admins (user_id) select id from auth.users where email = '" + esc(FH.user().email) + "';</code>"; return; }
  $a('flt').hidden = false;
  let q = sb.from('payments').select('id,user_id,email,plan,amount_millimes,status,receipt_path,created_at,admin_note').order('created_at', { ascending: false }).limit(100);
  if (filter === 'pending') q = q.eq('status', 'pending');
  const r = await q;
  if (r.error) { $a('msg').textContent = 'Erreur de chargement : ' + r.error.message; return; }
  const rows = r.data;
  $a('msg').textContent = rows.length ? '' : (filter === 'pending' ? 'Aucun reçu en attente.' : 'Aucun paiement.');
  const pr = await sb.from('profiles').select('user_id,first_name,last_name,phone,level,section').in('user_id', [...new Set(rows.map(p => p.user_id))]);
  const prof = Object.fromEntries((pr.data || []).map(x => [x.user_id, x]));
  const cls = x => { const l = LEVELS.find(y => y.id === (x && x.level)), c = SECTIONS.find(y => y.id === (x && x.section)); return l ? l.label + (c ? ' · ' + c.label : '') : '—'; };
  const urls = {};
  await Promise.all(rows.map(async p => { const s = await sb.storage.from('receipts').createSignedUrl(p.receipt_path, 600); urls[p.id] = s.data ? s.data.signedUrl : null; }));
  $a('list').innerHTML = rows.length ? `<table><thead><tr><th>Date</th><th>Élève</th><th>Classe</th><th>Offre</th><th>Montant</th><th>Reçu</th><th>Statut</th><th></th></tr></thead><tbody>${rows.map(p => `<tr>
    <td>${dt(p.created_at)}</td><td><b>${esc(((prof[p.user_id] || {}).first_name || '') + ' ' + ((prof[p.user_id] || {}).last_name || ''))}</b><br>${esc(p.email)}<br><small>${esc((prof[p.user_id] || {}).phone || '')}</small></td><td>${esc(cls(prof[p.user_id]))}</td><td>${p.plan === 'monthly' ? 'Mensuel' : 'Annuel'}</td><td>${p.amount_millimes / 1000} DT</td>
    <td>${urls[p.id] ? `<a href="${esc(urls[p.id])}" target="_blank" rel="noopener">Voir le reçu</a>` : '—'}</td>
    <td><span class="st ${p.status}">${{ pending: 'En attente', paid: 'Validé', rejected: 'Refusé', failed: 'Échoué' }[p.status] || p.status}</span>${p.admin_note ? '<br><small>' + esc(p.admin_note) + '</small>' : ''}</td>
    <td>${p.status === 'pending' ? `<div class="acts"><button class="btn small" data-ok="${p.id}">Valider</button><button class="btn small ghost" data-no="${p.id}">Refuser</button></div>` : ''}</td></tr>`).join('')}</tbody></table>` : '';
  document.querySelectorAll('[data-ok]').forEach(b => (b.onclick = async () => {
    if (!confirm('Valider ce paiement et ouvrir l\'accès ?')) return;
    const e = await sb.rpc('approve_payment', { p_id: b.dataset.ok });
    FH.toast(e.error ? 'Erreur : ' + e.error.message : 'Paiement validé, accès ouvert.'); load();
  }));
  document.querySelectorAll('[data-no]').forEach(b => (b.onclick = async () => {
    const note = prompt('Motif du refus (visible par l\'élève) :', 'Reçu illisible ou montant incorrect');
    if (note === null) return;
    const e = await sb.rpc('reject_payment', { p_id: b.dataset.no, p_note: note });
    FH.toast(e.error ? 'Erreur : ' + e.error.message : 'Reçu refusé.'); load();
  }));
}
document.querySelectorAll('#flt .chip').forEach(c => (c.onclick = () => { filter = c.dataset.s; document.querySelectorAll('#flt .chip').forEach(x => x.setAttribute('aria-pressed', x === c)); load(); }));
document.addEventListener('fh:plan', load);
load();

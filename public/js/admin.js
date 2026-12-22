// Page d'administration : valider les reçus, voir les élèves, changer une classe.
// Elle a sa propre session (clé de stockage séparée) : l'administrateur et un élève peuvent être connectés en même temps dans le même navigateur.
const cfg = window.FH_CONFIG || {};
const ok = !!(window.supabase && cfg.SUPABASE_URL && !/VOTRE/.test(cfg.SUPABASE_URL));
const sb = ok ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, { auth: { storageKey: 'fahhemni-admin-auth' } }) : null;
const $ = id => document.getElementById(id);
const esc = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dt = t => new Date(t).toLocaleString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const d = t => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
const clsLabel = (level, section) => {
  const l = LEVELS.find(x => x.id === level), c = SECTIONS.find(x => x.id === section);
  return l ? l.label + (c ? ' · ' + c.label : '') : '—';
};
const classOptions = cur => '<option value="" disabled' + (cur ? '' : ' selected') + '>Non choisie</option>' +
  LEVELS.flatMap(l => SECTIONS.filter(c => c.levels.includes(l.id)).map(c => { const v = l.id + '|' + c.id; return `<option value="${v}"${v === cur ? ' selected' : ''}>${clsLabel(l.id, c.id)}</option>`; })).join('');
function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 3500); }

let tab = 'pending', timer = null, pendingCount = 0;
const TABS = [['pending', 'Reçus en attente'], ['history', 'Historique'], ['students', 'Élèves']];

async function start() {
  if (!sb) { $('msg').textContent = "Le site n'est pas configuré (public/js/config.js)."; return; }
  const { data } = await sb.auth.getSession();
  if (!data.session) { $('msg').textContent = ''; $('login').hidden = false; $('panel').hidden = true; $('out').hidden = true; $('who').textContent = ''; return; }
  const adm = await sb.rpc('is_admin');
  $('login').hidden = true; $('out').hidden = false; $('who').textContent = data.session.user.email;
  if (adm.error) { $('msg').textContent = 'Impossible de vérifier ton rôle (' + adm.error.message + '). Exécute supabase/schema.sql dans Supabase.'; return; }
  if (!adm.data) { $('msg').innerHTML = "Ce compte n'est pas administrateur. Dans Supabase, SQL Editor, exécute : <code>insert into public.admins (user_id) select id from auth.users where email = '" + esc(data.session.user.email) + "';</code>"; return; }
  $('msg').textContent = ''; $('panel').hidden = false;
  await load();
  clearInterval(timer);
  timer = setInterval(() => { if (!document.hidden && !document.querySelector('.busy')) load(); }, 30000);
}

$('login').onsubmit = async e => {
  e.preventDefault();
  $('aerr').hidden = true;
  const r = await sb.auth.signInWithPassword({ email: $('ae').value.trim(), password: $('ap').value });
  if (r.error) { $('aerr').textContent = /Invalid login/i.test(r.error.message) ? 'E-mail ou mot de passe incorrect.' : r.error.message; $('aerr').hidden = false; return; }
  $('ap').value = ''; start();
};
$('out').onclick = async () => { await sb.auth.signOut(); clearInterval(timer); location.href = './'; };
$('q').oninput = () => filterRows();

function drawTabs() {
  $('tabs').innerHTML = TABS.map(t => `<button class="chip" data-t="${t[0]}" aria-pressed="${tab === t[0]}">${t[1]}${t[0] === 'pending' ? ' (' + pendingCount + ')' : ''}</button>`).join('');
  $('tabs').querySelectorAll('button').forEach(b => (b.onclick = () => { tab = b.dataset.t; $('q').value = ''; load(); }));
}
function filterRows() {
  const q = $('q').value.trim().toLowerCase(); let n = 0;
  document.querySelectorAll('#list tbody tr').forEach(tr => { const hit = !q || tr.dataset.s.includes(q); tr.hidden = !hit; if (hit) n++; });
  $('count').textContent = n + (tab === 'students' ? ' élève' : ' ligne') + (n > 1 ? 's' : '');
}

// Archivage : télécharge tous les reçus d'un mois dans un ZIP (avec un tableau récapitulatif)
const slug = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'x';
const csvCell = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
async function archiveMonth() {
  const m = $('amonth').value, msg = $('amsg'), btn = $('azip');
  if (!/^\d{4}-\d{2}$/.test(m)) { msg.textContent = 'Choisis un mois.'; return; }
  if (!window.JSZip) { msg.textContent = "La bibliothèque ZIP n'est pas chargée (connexion Internet ?)."; return; }
  const [y, mo] = m.split('-').map(Number);
  const from = new Date(y, mo - 1, 1).toISOString(), to = new Date(y, mo, 1).toISOString();
  btn.disabled = true; msg.textContent = 'Recherche des paiements…';
  try {
    const r = await sb.from('payments').select('id,user_id,email,plan,amount_millimes,status,receipt_path,created_at,reference').gte('created_at', from).lt('created_at', to).order('created_at').limit(1000);
    if (r.error) throw new Error(r.error.message);
    const rows = r.data;
    if (!rows.length) { msg.textContent = 'Aucun paiement ce mois-là.'; return; }
    const ids = [...new Set(rows.map(p => p.user_id))];
    const pr = await sb.from('profiles').select('user_id,first_name,last_name,phone,level,section').in('user_id', ids);
    const prof = Object.fromEntries((pr.data || []).map(x => [x.user_id, x]));
    const zip = new window.JSZip();
    const ST = { pending: 'en-attente', paid: 'valide', rejected: 'refuse', failed: 'echoue' };
    const csv = ['Date;Prénom;Nom;Téléphone;E-mail;Classe;Référence;Offre;Montant (DT);Statut;Fichier'];
    let done = 0, missing = 0;
    for (const p of rows) {
      const x = prof[p.user_id] || {};
      const ext = ((p.receipt_path || '').split('.').pop() || 'bin').toLowerCase();
      const name = new Date(p.created_at).toISOString().slice(0, 10) + '_' + slug((x.first_name || '') + ' ' + (x.last_name || '')) + '_' + slug(p.reference || p.id.slice(0, 6)) + '_' + (ST[p.status] || p.status) + '.' + ext;
      let ok = false;
      try {
        const s = await sb.storage.from('receipts').createSignedUrl(p.receipt_path, 120);
        if (s.data && s.data.signedUrl) {
          const f = await fetch(s.data.signedUrl);
          if (f.ok) { zip.file(name, await f.blob()); ok = true; }
        }
      } catch (e) { ok = false; }
      if (!ok) missing++;
      csv.push([new Date(p.created_at).toLocaleDateString('fr-FR'), x.first_name, x.last_name, x.phone, p.email, clsLabel(x.level, x.section), p.reference, p.plan === 'monthly' ? 'Mensuel' : 'Annuel', p.amount_millimes / 1000, ST[p.status] || p.status, ok ? name : '(fichier introuvable)'].map(csvCell).join(';'));
      done++; msg.textContent = 'Reçus téléchargés : ' + done + ' / ' + rows.length;
    }
    zip.file('liste-' + m + '.csv', '\ufeff' + csv.join('\r\n'));
    msg.textContent = 'Création du fichier ZIP…';
    const blob = await zip.generateAsync({ type: 'blob' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'recus-fahhemni-' + m + '.zip';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    msg.textContent = 'Terminé : ' + (rows.length - missing) + ' reçu(s) archivé(s)' + (missing ? ', ' + missing + ' introuvable(s)' : '') + '. Garde ce fichier dans un endroit privé : il contient des données d\'élèves.';
  } catch (e) {
    msg.textContent = 'Échec : ' + e.message;
  } finally { btn.disabled = false; }
}
$('azip').onclick = archiveMonth;
if (!$('amonth').value) { const n = new Date(); $('amonth').value = n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0'); }

async function load() {
  const cnt = await sb.from('payments').select('id', { count: 'exact', head: true }).eq('status', 'pending');
  pendingCount = cnt.count || 0;
  drawTabs();
  $('archive').hidden = tab !== 'history';
  if (tab === 'students') return loadStudents();
  let q = sb.from('payments').select('id,user_id,email,plan,amount_millimes,status,receipt_path,created_at,admin_note,reference').order('created_at', { ascending: tab === 'pending' }).limit(500);
  if (tab === 'pending') q = q.eq('status', 'pending');
  const r = await q;
  if (r.error) { $('list').innerHTML = ''; $('count').textContent = 'Erreur de chargement : ' + r.error.message; return; }
  const rows = r.data;
  const ids = [...new Set(rows.map(p => p.user_id))];
  const pr = ids.length ? await sb.from('profiles').select('user_id,first_name,last_name,phone,level,section').in('user_id', ids) : { data: [] };
  const prof = Object.fromEntries((pr.data || []).map(x => [x.user_id, x]));
  const urls = {};
  await Promise.all(rows.map(async p => { const s = await sb.storage.from('receipts').createSignedUrl(p.receipt_path, 600); urls[p.id] = s.data ? s.data.signedUrl : null; }));
  const ST = { pending: 'En attente', paid: 'Validé', rejected: 'Refusé', failed: 'Échoué' };
  $('list').innerHTML = rows.length ? `<table><thead><tr><th>Date</th><th>Prénom</th><th>Nom</th><th>Téléphone</th><th>Classe</th><th>E-mail</th><th>Référence</th><th>Offre</th><th>Montant</th><th>Reçu</th><th>Statut</th><th></th></tr></thead><tbody>${rows.map(p => {
    const x = prof[p.user_id] || {};
    const s = [x.first_name, x.last_name, x.phone, p.email, p.reference, clsLabel(x.level, x.section)].join(' ').toLowerCase();
    return `<tr data-s="${esc(s)}"><td>${dt(p.created_at)}</td><td>${esc(x.first_name) || '—'}</td><td>${esc(x.last_name) || '—'}</td><td>${esc(x.phone) || '—'}</td><td>${esc(clsLabel(x.level, x.section))}</td><td>${esc(p.email)}</td><td><b>${esc(p.reference) || '—'}</b></td>
    <td>${p.plan === 'monthly' ? 'Mensuel' : 'Annuel'}</td><td>${p.amount_millimes / 1000} DT</td>
    <td>${urls[p.id] ? `<a href="${esc(urls[p.id])}" target="_blank" rel="noopener">Voir le reçu</a>` : '—'}</td>
    <td><span class="st ${p.status}">${ST[p.status] || p.status}</span>${p.admin_note ? '<br><small>' + esc(p.admin_note) + '</small>' : ''}</td>
    <td>${p.status === 'pending' ? `<div class="acts"><button class="btn small" data-ok="${p.id}">Valider</button><button class="btn small ghost" data-no="${p.id}">Refuser</button></div>` : ''}</td></tr>`;
  }).join('')}</tbody></table>` : '';
  $('count').textContent = rows.length ? '' : (tab === 'pending' ? 'Aucun reçu en attente.' : 'Aucun paiement.');
  document.querySelectorAll('[data-ok]').forEach(b => (b.onclick = async () => {
    b.classList.add('busy'); b.disabled = true;
    if (!confirm('Valider ce paiement et ouvrir l\'accès ?')) { b.classList.remove('busy'); b.disabled = false; return; }
    const e = await sb.rpc('approve_payment', { p_id: b.dataset.ok });
    toast(e.error ? 'Erreur : ' + e.error.message : 'Paiement validé, accès ouvert.'); load();
  }));
  document.querySelectorAll('[data-no]').forEach(b => (b.onclick = async () => {
    const note = prompt("Motif du refus (visible par l'élève) :", 'Reçu illisible ou montant incorrect');
    if (note === null) return;
    const e = await sb.rpc('reject_payment', { p_id: b.dataset.no, p_note: note });
    toast(e.error ? 'Erreur : ' + e.error.message : 'Reçu refusé.'); load();
  }));
  filterRows();
}

async function loadStudents() {
  const [pr, su] = await Promise.all([
    sb.from('profiles').select('user_id,first_name,last_name,phone,email,level,section,created_at,trial_eligible,trial_ends_at').order('created_at', { ascending: false }).limit(2000),
    sb.from('subscriptions').select('user_id,plan,active_until').limit(2000),
  ]);
  if (pr.error) { $('list').innerHTML = ''; $('count').textContent = 'Erreur de chargement : ' + pr.error.message; return; }
  const subs = Object.fromEntries((su.data || []).map(x => [x.user_id, x]));
  $('list').innerHTML = `<table><thead><tr><th>Inscrit le</th><th>Prénom</th><th>Nom</th><th>Téléphone</th><th>E-mail</th><th>Classe</th><th>Essai gratuit</th><th>Abonnement</th></tr></thead><tbody>${pr.data.map(x => {
    const s = subs[x.user_id], live = s && new Date(s.active_until) > new Date();
    const search = [x.first_name, x.last_name, x.phone, x.email, clsLabel(x.level, x.section)].join(' ').toLowerCase();
    return `<tr data-s="${esc(search)}"><td>${d(x.created_at)}</td><td>${esc(x.first_name) || '—'}</td><td>${esc(x.last_name) || '—'}</td><td>${esc(x.phone) || '—'}</td><td>${esc(x.email)}</td>
    <td><select data-cls="${x.user_id}" aria-label="Classe">${classOptions(x.level && x.section ? x.level + '|' + x.section : '')}</select></td>
    <td>${x.trial_ends_at ? (new Date(x.trial_ends_at) > new Date() ? `<span class="st pending">En cours</span><br><small>jusqu'au ${d(x.trial_ends_at)}</small>` : `<span class="st rejected">Terminé</span><br><small>le ${d(x.trial_ends_at)}</small>`) : (x.trial_eligible ? '<small>pas encore commencé</small>' : '—')}</td>
    <td>${s ? `<span class="st ${live ? 'paid' : 'rejected'}">${live ? 'Actif' : 'Terminé'}</span><br><small>${s.plan === 'monthly' ? 'Mensuel' : 'Annuel'} · jusqu'au ${d(s.active_until)}</small>` : 'Aucun'}</td></tr>`;
  }).join('')}</tbody></table>`;
  document.querySelectorAll('[data-cls]').forEach(sel => (sel.onchange = async () => {
    sel.classList.add('busy');
    const [level, section] = sel.value.split('|');
    const e = await sb.rpc('admin_set_class', { p_user: sel.dataset.cls, p_level: level, p_section: section });
    sel.classList.remove('busy');
    toast(e.error ? 'Erreur : ' + e.error.message : 'Classe modifiée.');
  }));
  filterRows();
}

start();

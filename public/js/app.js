// Fahhemni : connexion (Supabase), abonnement, paiement (Flouci via /api/checkout) et sommaire.
const FH = (() => {
  const cfg = window.FH_CONFIG || {};
  const configured = !!(window.supabase && cfg.SUPABASE_URL && !/VOTRE/.test(cfg.SUPABASE_URL) && cfg.SUPABASE_ANON_KEY && !/VOTRE/.test(cfg.SUPABASE_ANON_KEY));
  const sb = configured ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;
  const PLANS = { monthly: { label: 'Mensuel', price: 30 }, annual: { label: 'Annuel', price: 100 } };
  let session = null, sub = null;
  const $ = id => document.getElementById(id);
  const fmt = t => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const user = () => (session ? session.user : null);
  const isActive = () => !!(sub && new Date(sub.active_until) > new Date());
  const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 4200); };

  async function refresh() {
    if (!sb) { paintHeader(); return; }
    const { data } = await sb.auth.getSession();
    session = data.session;
    sub = null;
    if (session) {
      const r = await sb.from('subscriptions').select('plan,active_until,renew_reminder').maybeSingle();
      sub = r.data || null;
    }
    paintHeader();
    document.dispatchEvent(new Event('fh:plan'));
  }

  function paintHeader() {
    const b = $('acct'); if (!b) return;
    b.textContent = user() ? (isActive() ? 'Mon compte (abonné)' : 'Mon compte') : 'Connexion';
    b.onclick = () => (user() ? openAccount() : openAuth());
    let bar = $('renewbar');
    const left = sub ? Math.ceil((new Date(sub.active_until) - new Date()) / 864e5) : null;
    if (sub && sub.plan === 'monthly' && sub.renew_reminder && left !== null && left >= 0 && left <= 5) {
      if (!bar) { bar = document.createElement('div'); bar.id = 'renewbar'; bar.className = 'renewbar'; document.querySelector('.site-header').after(bar); }
      bar.innerHTML = `<span>Ton abonnement mensuel se termine ${left === 0 ? "aujourd'hui" : 'dans ' + left + ' jour' + (left > 1 ? 's' : '')}. Pour continuer, paie à nouveau 30 DT.</span> <button class="btn small light" id="renewgo">Renouveler</button>`;
      $('renewgo').onclick = () => checkout('monthly');
    } else if (bar) bar.remove();
  }

  function mount() {
    document.body.insertAdjacentHTML('beforeend', `
<div id="toast" role="status" aria-live="polite"></div>
<dialog id="dAuth"><form method="dialog" id="fAuth"><h2 id="authTitle">Connexion</h2>
<label for="em">Adresse e-mail</label><input id="em" type="email" required autocomplete="email" placeholder="prenom@exemple.com">
<label for="pw">Mot de passe</label><input id="pw" type="password" required minlength="8" autocomplete="current-password" placeholder="8 caractères minimum">
<p class="err" id="authErr" role="alert" hidden></p>
<div class="row wrap-row"><button type="button" class="btn ghost small" data-close>Annuler</button><button class="btn small" id="authGo">Se connecter</button></div>
<p class="alt"><button type="button" class="link" id="authSwitch">Pas encore de compte ? Créer un compte</button> · <button type="button" class="link" id="authForgot">Mot de passe oublié</button></p></form></dialog>
<dialog id="dPw"><form method="dialog" id="fPw"><h2>Nouveau mot de passe</h2><label for="pw2">Nouveau mot de passe</label><input id="pw2" type="password" required minlength="8" autocomplete="new-password">
<p class="err" id="pwErr" role="alert" hidden></p><div class="row"><button class="btn small">Enregistrer</button></div></form></dialog>
<dialog id="dPay"><form method="dialog" id="fPay"><h2>Choisis ton abonnement</h2>
<label class="radio"><input type="radio" name="pl" value="annual" checked> <span><b>Annuel : 100 DT</b><br><small>8,33 DT par mois, 260 DT d'économie</small></span></label>
<label class="radio"><input type="radio" name="pl" value="monthly"> <span><b>Mensuel : 30 DT</b><br><small>30 jours d'accès</small></span></label>
<p class="terms">Paiement sécurisé par Flouci : portefeuille Flouci ou autre portefeuille, carte bancaire ou carte postale. Il n'y a aucun prélèvement automatique : tu paies une fois pour 30 jours (mensuel) ou 365 jours (annuel), et tu repaies seulement si tu veux continuer.</p>
<p class="err" id="payErr" role="alert" hidden></p>
<div class="row"><button type="button" class="btn ghost small" data-close>Annuler</button><button class="btn small" id="payBtn">Payer 100 DT</button></div></form></dialog>
<dialog id="dAcc"><h2>Mon compte</h2><p id="accInfo"></p><p id="accPlan"></p><div class="row wrap-row"><button class="btn ghost small" data-close>Fermer</button><button class="btn ghost small" id="renew">Prolonger</button><button class="btn ghost small" id="cancel" hidden>Résilier l'abonnement</button><button class="btn ghost small" id="resume" hidden>Reprendre l'abonnement</button><button class="btn small" id="out">Se déconnecter</button></div></dialog>
<dialog id="dCancel"><h2>Résilier l'abonnement mensuel ?</h2><p id="cancelTxt"></p><div class="row"><button class="btn ghost small" data-close>Garder l'abonnement</button><button class="btn small" id="cancelOk">Confirmer la résiliation</button></div></dialog>`);
    document.querySelectorAll('[data-close]').forEach(b => (b.onclick = () => b.closest('dialog').close()));

    let signup = false;
    const setMode = s => {
      signup = s;
      $('authTitle').textContent = s ? 'Créer un compte' : 'Connexion';
      $('authGo').textContent = s ? 'Créer mon compte' : 'Se connecter';
      $('authSwitch').textContent = s ? 'J\'ai déjà un compte' : 'Pas encore de compte ? Créer un compte';
      $('pw').autocomplete = s ? 'new-password' : 'current-password';
      $('authErr').hidden = true;
    };
    $('authSwitch').onclick = () => setMode(!signup);
    $('authForgot').onclick = async () => {
      const email = $('em').value.trim();
      if (!email) { showErr('authErr', "Écris ton adresse e-mail au-dessus, puis clique à nouveau."); return; }
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/app.html' });
      if (error) showErr('authErr', error.message); else { $('dAuth').close(); toast('E-mail envoyé. Ouvre le lien pour choisir un nouveau mot de passe.'); }
    };
    const showErr = (id, m) => { const e = $(id); e.textContent = m; e.hidden = false; };
    const frErr = m => /Invalid login/i.test(m) ? 'E-mail ou mot de passe incorrect.' : /already registered/i.test(m) ? 'Cette adresse a déjà un compte. Connecte-toi.' : /Email not confirmed/i.test(m) ? "Confirme d'abord ton adresse avec le lien reçu par e-mail." : /at least/i.test(m) ? 'Le mot de passe doit avoir au moins 8 caractères.' : m;
    $('fAuth').onsubmit = async e => {
      e.preventDefault();
      if (!sb) { showErr('authErr', "Le site n'est pas encore configuré (public/js/config.js)."); return; }
      $('authErr').hidden = true; $('authGo').disabled = true;
      const email = $('em').value.trim(), password = $('pw').value;
      const r = signup ? await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + '/app.html' } }) : await sb.auth.signInWithPassword({ email, password });
      $('authGo').disabled = false;
      if (r.error) { showErr('authErr', frErr(r.error.message)); return; }
      $('dAuth').close();
      if (signup && !r.data.session) { toast('Compte créé. Confirme ton adresse avec le lien reçu par e-mail, puis connecte-toi.'); return; }
      await refresh(); toast('Connecté');
      const f = afterAuth; afterAuth = null; if (f) f();
    };
    $('fPw').onsubmit = async e => {
      e.preventDefault();
      const { error } = await sb.auth.updateUser({ password: $('pw2').value });
      if (error) showErr('pwErr', frErr(error.message)); else { $('dPw').close(); toast('Mot de passe modifié'); }
    };

    document.querySelectorAll('input[name=pl]').forEach(r => (r.onchange = () => { $('payBtn').textContent = 'Payer ' + PLANS[r.value].price + ' DT'; }));
    $('fPay').onsubmit = async e => {
      e.preventDefault();
      const plan = document.querySelector('input[name=pl]:checked').value;
      $('payErr').hidden = true; $('payBtn').disabled = true; $('payBtn').textContent = 'Redirection…';
      try {
        const r = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + session.access_token }, body: JSON.stringify({ plan }) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok || !d.payUrl) throw new Error(d.error || 'Le paiement a échoué.');
        location.href = d.payUrl;
      } catch (err) {
        showErr('payErr', err.message); $('payBtn').disabled = false; $('payBtn').textContent = 'Payer ' + PLANS[plan].price + ' DT';
      }
    };

    $('renew').onclick = () => { $('dAcc').close(); checkout(sub && sub.plan === 'monthly' ? 'monthly' : 'annual'); };
    $('cancel').onclick = () => {
      $('cancelTxt').textContent = `Il n'y a pas de prélèvement automatique. Ton accès reste actif jusqu'au ${fmt(sub.active_until)}, puis il s'arrête. Nous ne t'enverrons plus de rappel de renouvellement.`;
      $('dAcc').close(); $('dCancel').showModal();
    };
    $('cancelOk').onclick = async () => {
      const { error } = await sb.rpc('set_reminder', { enabled: false });
      $('dCancel').close();
      if (error) { toast("La résiliation n'a pas pu être enregistrée. Réessaie."); return; }
      await refresh(); toast("Abonnement résilié. Accès jusqu'au " + fmt(sub.active_until));
    };
    $('resume').onclick = async () => { await sb.rpc('set_reminder', { enabled: true }); $('dAcc').close(); await refresh(); toast('Rappel de renouvellement réactivé'); };
    $('out').onclick = async () => { await sb.auth.signOut(); $('dAcc').close(); await refresh(); toast('Déconnecté'); };

    if (sb) sb.auth.onAuthStateChange(ev => { if (ev === 'PASSWORD_RECOVERY') $('dPw').showModal(); });
    afterReturn();
  }

  let afterAuth = null;
  function openAuth(cb) {
    afterAuth = cb || null;
    if (!sb) { toast("Le site n'est pas encore configuré : renseigne public/js/config.js."); return; }
    $('dAuth').showModal();
  }
  function openAccount() {
    $('accInfo').textContent = user().email;
    let t = "Pas d'abonnement actif.";
    if (sub) {
      const live = isActive();
      t = sub.plan === 'monthly'
        ? (live ? (sub.renew_reminder ? `Abonnement mensuel, 30 DT. Accès jusqu'au ${fmt(sub.active_until)}. Pense à repayer pour continuer.` : `Abonnement mensuel résilié. Accès jusqu'au ${fmt(sub.active_until)}, sans renouvellement.`) : `Abonnement mensuel terminé le ${fmt(sub.active_until)}.`)
        : (live ? `Abonnement annuel, 100 DT. Accès jusqu'au ${fmt(sub.active_until)}.` : `Abonnement annuel terminé le ${fmt(sub.active_until)}.`);
    }
    $('accPlan').textContent = t;
    $('renew').textContent = isActive() ? 'Prolonger' : "S'abonner";
    $('cancel').hidden = !(sub && sub.plan === 'monthly' && isActive() && sub.renew_reminder);
    $('resume').hidden = !(sub && sub.plan === 'monthly' && isActive() && !sub.renew_reminder);
    $('dAcc').showModal();
  }
  function checkout(type) {
    const go = () => { const r = document.querySelector(`input[name=pl][value=${type || 'annual'}]`); r.checked = true; r.dispatchEvent(new Event('change')); $('payBtn').disabled = false; $('dPay').showModal(); };
    user() ? go() : openAuth(go);
  }

  // Retour de la page de paiement Flouci.
  async function afterReturn() {
    const q = new URLSearchParams(location.search), p = q.get('paiement');
    if (!p) return;
    history.replaceState(null, '', location.pathname + (q.get('lesson') ? '?lesson=' + q.get('lesson') : ''));
    if (p === 'echec') { toast('Paiement annulé ou refusé. Tu peux réessayer.'); return; }
    toast('Paiement reçu. Activation en cours…');
    for (let i = 0; i < 10 && !isActive(); i++) { await new Promise(r => setTimeout(r, 1500)); await refresh(); }
    toast(isActive() ? 'Paiement confirmé. Ton abonnement est actif.' : 'Paiement en cours de validation. Reviens dans quelques minutes.');
  }

  function renderToc(el, filter, current, pick, tab) {
    const list = TOC[filter.level + '|' + filter.section] || [];
    const groups = [['Au programme de la classe', list.filter(e => !e.rev)], ["Révision : cours vus les années d'avant", list.filter(e => e.rev)]].filter(g => g[1].length);
    const row = (i, label, meta, t, k) => `<li><button class="item" data-id="${i.id}" data-tab="${t}" data-ex="${k}" ${current === i.id && k === 0 && ((t === 'cours' && (!tab || tab === 'cours')) || (t === 'ex' && tab === 'ex')) ? 'aria-current="true"' : ''}><span class="t">${label}</span><span class="dots" aria-hidden="true"></span><span class="meta">${meta}</span></button></li>`;
    el.innerHTML = groups.map(g => `<h3 class="subject">${g[0]}</h3>` + g[1].map(e => {
      const i = byId(e.id);
      return `<div class="chap">${i.chapter}</div><ul>` + row(i, 'Cours : ' + i.title, i.min + ' min', 'cours', 0) + i.exLevels.map((x, k) => row(i, 'Série ' + (k + 1) + ' [' + x + ']', 'corrigée', 'ex', k)).join('') + '</ul>';
    }).join('')).join('') || '<p>Aucune leçon pour ce choix.</p>';
    el.querySelectorAll('button.item').forEach(b => (b.onclick = () => pick(b.dataset.id, b.dataset.tab, +b.dataset.ex)));
  }

  const ready = refresh();
  return { mount, user, openAuth, checkout, renderToc, toast, isActive, ready, sb, configured: () => configured };
})();

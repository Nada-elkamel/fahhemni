// Fahhemni : connexion (Supabase), abonnement, paiement par virement avec envoi du reçu et sommaire.
const FH = (() => {
  const cfg = window.FH_CONFIG || {};
  const configured = !!(window.supabase && cfg.SUPABASE_URL && !/VOTRE/.test(cfg.SUPABASE_URL) && cfg.SUPABASE_ANON_KEY && !/VOTRE/.test(cfg.SUPABASE_ANON_KEY));
  const sb = configured ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;
  const PLANS = { monthly: { label: 'Mensuel', price: 30 }, annual: { label: 'Annuel', price: 130 } };
  let session = null, sub = null, profile = null, admin = false, profAsked = false;
  const $ = id => document.getElementById(id);
  const fmt = t => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const user = () => (session ? session.user : null);
  const classLabel = (level, section) => {
    const l = LEVELS.find(x => x.id === level), c = SECTIONS.find(x => x.id === section);
    return l ? l.label + (c ? ' · ' + c.label : '') : '';
  };
  const classOptions = () => LEVELS.flatMap(l => SECTIONS.filter(c => c.levels.includes(l.id)).map(c => `<option value="${l.id}|${c.id}">${classLabel(l.id, c.id)}</option>`)).join('');
  let trial = null; // { lesson, ends_at } si l'élève a droit à l'essai gratuit
  const trialOn = () => !!(trial && new Date(trial.ends_at) > new Date());
  const canRead = id => isActive() || admin || (trialOn() && trial.lesson === id);
  const isActive = () => !!(sub && new Date(sub.active_until) > new Date());
  const annualActive = () => isActive() && sub.plan === 'annual';
  const toast = (m, ms, n = 0) => { const t = $('toast'); if (!t) { if (n < 20) setTimeout(() => toast(m, ms, n + 1), 250); return; } t.textContent = m; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), ms || 4200); };

  // Une seule session active par compte : se connecter ailleurs déconnecte l'ancien appareil.
  const TK = 'fh-session-token';
  const newToken = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''));
  async function claimSession() {
    const t = newToken();
    const r = await sb.rpc('claim_session', { p_token: t });
    if (!r || !r.error) localStorage.setItem(TK, t);
  }
  // true si la session est valide (ou si on ne peut pas savoir) ; false si un autre appareil a pris la place
  async function sessionStillMine() {
    const t = localStorage.getItem(TK);
    if (!t) { try { await claimSession(); } catch (e) { /* hors ligne */ } return true; }
    try {
      const r = await sb.rpc('session_status', { p_token: t });
      if (r && r.data === 'other') return false;
      if (r && r.data === 'none') await claimSession();
    } catch (e) { /* réseau coupé : on réessaiera */ }
    return true;
  }
  async function kickedOut() {
    localStorage.removeItem(TK);
    await sb.auth.signOut({ scope: 'local' });
    await refresh();
    toast('Ton compte vient de se connecter sur un autre appareil : tu as été déconnecté ici. Un compte est personnel (un seul appareil à la fois).', 12000);
  }

  async function refresh() {
    if (!sb) { paintHeader(); return; }
    const { data } = await sb.auth.getSession();
    session = data.session;
    sub = null; profile = null; admin = false; trial = null;
    if (session) {
      const pr = await sb.from('profiles').select('first_name,last_name,phone,level,section').maybeSingle();
      profile = pr.data || null;
      const ad = await sb.rpc('is_admin');
      admin = !!ad.data;
      if (!admin && !(await sessionStillMine())) { await sb.auth.signOut({ scope: 'local' }); localStorage.removeItem(TK); session = null; profile = null; paintHeader(); document.dispatchEvent(new Event('fh:plan')); toast('Ton compte vient de se connecter sur un autre appareil : tu as été déconnecté ici. Un compte est personnel (un seul appareil à la fois).', 12000); return; }
      const r = await sb.from('subscriptions').select('plan,active_until,renew_reminder').maybeSingle();
      sub = r.data || null;
      if (!admin && profile && profile.level) {
        try { const t = await sb.rpc('trial_info'); if (t && t.data && t.data.eligible && t.data.ends_at) trial = { lesson: t.data.lesson, ends_at: t.data.ends_at }; } catch (e) { trial = null; }
      }
    }
    paintHeader();
    document.dispatchEvent(new Event('fh:plan'));
    if (session && trial && !trialOn() && !isActive() && localStorage.getItem('fh-trial-alert') !== trial.ends_at) {
      localStorage.setItem('fh-trial-alert', trial.ends_at);
      toast("Ton essai gratuit de 3 jours est terminé. Abonne-toi pour continuer : 30 DT par mois ou 130 DT par an.", 12000);
    }
    if (session && !admin && !(profile && profile.level) && !profAsked && $('dProf')) { profAsked = true; openProfile(); }
  }

  function paintHeader() {
    const b = $('acct'); if (!b) return;
    b.textContent = user() ? (isActive() ? 'Mon compte (abonné)' : 'Mon compte') : 'Connexion';
    b.onclick = () => (user() ? openAccount() : openAuth());
    document.querySelectorAll('.nav a[href$="#tarifs"]').forEach(a => { a.hidden = annualActive(); });
    let bar = $('renewbar');
    const left = sub ? Math.ceil((new Date(sub.active_until) - new Date()) / 864e5) : null;
    if (sub && sub.plan === 'monthly' && sub.renew_reminder && left !== null && left >= 0 && left <= 5) {
      if (!bar) { bar = document.createElement('div'); bar.id = 'renewbar'; bar.className = 'renewbar'; document.querySelector('.site-header').after(bar); }
      bar.innerHTML = `<span>Ton abonnement mensuel se termine ${left === 0 ? "aujourd'hui" : 'dans ' + left + ' jour' + (left > 1 ? 's' : '')}. Pour continuer, envoie un nouveau virement de 30 DT.</span> <button class="btn small light" id="renewgo">Renouveler</button>`;
      $('renewgo').onclick = () => checkout('monthly');
    } else if (bar) bar.remove();
    // Essai gratuit : décompte et rappel du chapitre offert
    let tb = $('trialbar');
    if (!isActive() && trialOn()) {
      const ms = new Date(trial.ends_at) - new Date(), d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5);
      const left2 = d > 0 ? d + ' jour' + (d > 1 ? 's' : '') + (h ? ' ' + h + ' h' : '') : (h > 0 ? h + ' h' : "moins d'une heure");
      const t = byId(trial.lesson);
      if (!tb) { tb = document.createElement('div'); tb.id = 'trialbar'; tb.className = 'renewbar'; document.querySelector('.site-header').after(tb); }
      tb.innerHTML = `<span>Essai gratuit : il te reste <b>${left2}</b>. Seul le chapitre « ${t ? t.title : 'offert'} » est ouvert. Abonne-toi pour débloquer tous les cours.</span> <button class="btn small light" id="trialgo">S'abonner</button>`;
      $('trialgo').onclick = () => checkout('annual');
    } else if (tb) tb.remove();
  }

  function mount() {
    document.body.insertAdjacentHTML('beforeend', `
<div id="toast" role="status" aria-live="polite"></div>
<dialog id="dAuth"><form method="dialog" id="fAuth"><h2 id="authTitle">Connexion</h2>
<div id="suFields" hidden>
<div class="two"><div><label for="fn">Prénom</label><input id="fn" type="text" autocomplete="given-name" maxlength="60"></div><div><label for="ln">Nom</label><input id="ln" type="text" autocomplete="family-name" maxlength="60"></div></div>
<label for="ph">Numéro de téléphone</label><input id="ph" type="tel" inputmode="numeric" autocomplete="tel" placeholder="22 123 456" maxlength="20">
<label for="cl">Classe dans laquelle tu t'inscris</label><select id="cl"><option value="">Choisis ta classe</option>${classOptions()}</select>
</div>
<label for="em">Adresse e-mail</label><input id="em" type="email" required autocomplete="email" placeholder="prenom@exemple.com">
<label for="pw">Mot de passe</label><input id="pw" type="password" required minlength="8" autocomplete="current-password" placeholder="8 caractères minimum">
<p class="err" id="authErr" role="alert" hidden></p>
<div class="row wrap-row"><button type="button" class="btn ghost small" data-close>Annuler</button><button class="btn small" id="authGo">Se connecter</button></div>
<p class="alt"><button type="button" class="link" id="authSwitch">Pas encore de compte ? Créer un compte</button> · <button type="button" class="link" id="authForgot">Mot de passe oublié</button></p></form></dialog>
<dialog id="dPw"><form method="dialog" id="fPw"><h2>Nouveau mot de passe</h2><label for="pw2">Nouveau mot de passe</label><input id="pw2" type="password" required minlength="8" autocomplete="new-password">
<p class="err" id="pwErr" role="alert" hidden></p><div class="row"><button class="btn small">Enregistrer</button></div></form></dialog>
<dialog id="dProf"><form id="fProf"><h2>Complète ton profil</h2><p>Choisis ta classe : tu verras uniquement les cours de cette classe. Tu ne pourras plus la changer toi-même ensuite.</p>
<div class="two"><div><label for="pfn">Prénom</label><input id="pfn" type="text" required maxlength="60"></div><div><label for="pln">Nom</label><input id="pln" type="text" required maxlength="60"></div></div>
<label for="pph">Numéro de téléphone</label><input id="pph" type="tel" inputmode="numeric" required placeholder="22 123 456" maxlength="20">
<label for="pcl">Ta classe</label><select id="pcl" required><option value="">Choisis ta classe</option>${classOptions()}</select>
<p class="err" id="profErr" role="alert" hidden></p>
<div class="row"><button type="button" class="btn ghost small" data-close>Plus tard</button><button class="btn small" id="profBtn">Enregistrer</button></div></form></dialog>
<dialog id="dPay"><form id="fPay"><h2>Choisis ton abonnement</h2>
<label class="radio"><input type="radio" name="pl" value="annual" checked> <span><b>Annuel : 130 DT</b><br><small>10,83 DT par mois, 230 DT d'économie</small></span></label>
<label class="radio"><input type="radio" name="pl" value="monthly"> <span><b>Mensuel : 30 DT</b><br><small>30 jours d'accès</small></span></label>
<div class="bank" id="bankBox"></div>
<label for="rcpt">Reçu du paiement : photo, capture d'écran ou PDF (5 Mo maximum)</label><div class="filezone"><input type="file" id="rcpt" class="sr" accept="image/jpeg,image/png,image/webp,application/pdf"><label class="filebtn" for="rcpt">Choisir le reçu</label><span class="fname" id="fname">Aucun fichier choisi</span></div>
<p class="terms">Il n'y a aucun prélèvement automatique : tu fais un virement pour 30 jours (mensuel) ou 365 jours (annuel), et tu en refais un seulement si tu veux continuer. Ton accès s'ouvre dès que nous avons vérifié ton reçu.</p>
<p class="err" id="payErr" role="alert" hidden></p>
<div class="row"><button type="button" class="btn ghost small" data-close>Annuler</button><button class="btn small" id="payBtn">Envoyer le reçu</button></div></form></dialog>
<dialog id="dAcc"><h2>Mon compte</h2><p id="accInfo"></p><p id="accPlan"></p><p id="accPay" class="terms"></p><div class="row wrap-row"><button class="btn ghost small" data-close>Fermer</button><button class="btn ghost small" id="renew">Prolonger</button><button class="btn ghost small" id="cancel" hidden>Résilier l'abonnement</button><button class="btn ghost small" id="resume" hidden>Reprendre l'abonnement</button><button class="btn small" id="out">Se déconnecter</button></div></dialog>
<dialog id="dCancel"><h2>Résilier l'abonnement mensuel ?</h2><p id="cancelTxt"></p><div class="row"><button class="btn ghost small" data-close>Garder l'abonnement</button><button class="btn small" id="cancelOk">Confirmer la résiliation</button></div></dialog>`);
    document.querySelectorAll('[data-close]').forEach(b => (b.onclick = () => b.closest('dialog').close()));

    let signup = false;
    const setMode = s => {
      signup = s;
      $('authTitle').textContent = s ? 'Créer un compte' : 'Connexion';
      $('authGo').textContent = s ? 'Créer mon compte' : 'Se connecter';
      $('authSwitch').textContent = s ? 'J\'ai déjà un compte' : 'Pas encore de compte ? Créer un compte';
      $('pw').autocomplete = s ? 'new-password' : 'current-password';
      $('suFields').hidden = !s;
      ['fn', 'ln', 'ph', 'cl'].forEach(id => ($(id).required = s));
      $('authErr').hidden = true;
    };
    $('authSwitch').onclick = () => setMode(!signup);
    $('dAuth').addEventListener('close', () => { $('fAuth').reset(); setMode(false); $('dAuth').scrollTop = 0; });
    $('authForgot').onclick = async () => {
      const email = $('em').value.trim();
      if (!email) { showErr('authErr', "Écris ton adresse e-mail au-dessus, puis clique à nouveau."); return; }
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/app.html' });
      if (error) showErr('authErr', error.message); else { $('dAuth').close(); toast('E-mail envoyé. Ouvre le lien pour choisir un nouveau mot de passe.'); }
    };
    const showErr = (id, m) => { const e = $(id); e.textContent = m; e.hidden = false; };
    const frErr = m => /rate limit|too many requests|over_email_send_rate_limit/i.test(m) ? "Trop d'e-mails de confirmation ont été envoyés. Attends environ une heure avant de réessayer, ou contacte-nous pour ouvrir ton compte." : /failed to fetch|networkerror|load failed/i.test(m) ? "Impossible de joindre le serveur. Vérifie ta connexion internet, désactive ton bloqueur de publicités, puis réessaie." : /Invalid login/i.test(m) ? 'E-mail ou mot de passe incorrect.' : /already registered/i.test(m) ? 'Cette adresse a déjà un compte. Connecte-toi.' : /Email not confirmed/i.test(m) ? "Confirme d'abord ton adresse avec le lien reçu par e-mail." : /at least/i.test(m) ? 'Le mot de passe doit avoir au moins 8 caractères.' : m;
    $('fAuth').onsubmit = async e => {
      e.preventDefault();
      if (!sb) { showErr('authErr', "Le site n'est pas encore configuré (public/js/config.js)."); return; }
      $('authErr').hidden = true; $('authGo').disabled = true;
      const email = $('em').value.trim(), password = $('pw').value;
      let meta = null;
      if (signup) {
        const first = $('fn').value.trim(), last = $('ln').value.trim(), cls = $('cl').value;
        const phone = $('ph').value.replace(/[\s.-]/g, '').replace(/^(\+216|00216|216)/, '');
        if (!first || !last) { $('authGo').disabled = false; return showErr('authErr', 'Écris ton prénom et ton nom.'); }
        if (!/^[2-579]\d{7}$/.test(phone)) { $('authGo').disabled = false; return showErr('authErr', 'Écris un numéro de téléphone tunisien à 8 chiffres, par exemple 22 123 456.'); }
        if (!cls) { $('authGo').disabled = false; return showErr('authErr', 'Choisis ta classe.'); }
        meta = { first_name: first, last_name: last, phone, level: cls.split('|')[0], section: cls.split('|')[1] };
      }
      const r = signup ? await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + '/app.html', data: meta } }) : await sb.auth.signInWithPassword({ email, password });
      $('authGo').disabled = false;
      if (r.error) { showErr('authErr', frErr(r.error.message)); return; }
      if (signup && r.data.user && r.data.user.identities && r.data.user.identities.length === 0) { return showErr('authErr', 'Cette adresse a déjà un compte. Clique sur « J\'ai déjà un compte » pour te connecter, ou utilise une autre adresse.'); }
      $('dAuth').close();
      if (signup && !r.data.session) { toast('Compte créé. Ouvre le lien que tu as reçu par e-mail pour confirmer ton adresse (regarde aussi les courriers indésirables), puis connecte-toi.', 9000); return; }
      if (r.data && r.data.session) { try { await claimSession(); } catch (e) { /* vérifié au prochain chargement */ } }
      await refresh(); toast('Connecté');
      const f = afterAuth; afterAuth = null; if (f) f();
    };
    $('fPw').onsubmit = async e => {
      e.preventDefault();
      const { error } = await sb.auth.updateUser({ password: $('pw2').value });
      if (error) showErr('pwErr', frErr(error.message)); else { $('dPw').close(); toast('Mot de passe modifié'); }
    };

    $('fProf').onsubmit = async e => {
      e.preventDefault();
      const phone = $('pph').value.replace(/[\s.-]/g, '').replace(/^(\+216|00216|216)/, '');
      if (!/^[2-579]\d{7}$/.test(phone)) return showErr('profErr', 'Écris un numéro de téléphone tunisien à 8 chiffres, par exemple 22 123 456.');
      const [level, section] = $('pcl').value.split('|');
      $('profBtn').disabled = true;
      const r = await sb.rpc('complete_profile', { p_first: $('pfn').value.trim(), p_last: $('pln').value.trim(), p_phone: phone, p_level: level, p_section: section });
      $('profBtn').disabled = false;
      if (r.error) return showErr('profErr', r.error.message);
      $('dProf').close(); await refresh(); toast('Profil enregistré. Tu vois maintenant les cours de ta classe.');
    };
    document.querySelectorAll('input[name=pl]').forEach(r => (r.onchange = paintBank));
    $('rcpt').onchange = () => { $('fname').textContent = $('rcpt').files[0] ? $('rcpt').files[0].name : 'Aucun fichier choisi'; };
    $('fPay').onsubmit = async e => {
      e.preventDefault();
      const plan = document.querySelector('input[name=pl]:checked').value, f = $('rcpt').files[0];
      $('payErr').hidden = true;
      if (!f) return showErr('payErr', 'Choisis le reçu de ton virement.');
      if (f.size > 5 * 1024 * 1024) return showErr('payErr', 'Le fichier dépasse 5 Mo. Envoie une capture plus légère.');
      if (!/^(image\/(jpeg|png|webp)|application\/pdf)$/.test(f.type)) return showErr('payErr', 'Envoie une image (JPG, PNG, WebP) ou un PDF.');
      $('payBtn').disabled = true; $('payBtn').textContent = 'Envoi…';
      const ext = (f.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'bin';
      const path = user().id + '/' + Date.now() + '.' + ext;
      const up = await sb.storage.from('receipts').upload(path, f, { contentType: f.type, upsert: false });
      let err = up.error ? "Le reçu n'a pas pu être envoyé. Réessaie. (détail : " + up.error.message + ')' : null;
      if (!err) {
        const ins = await sb.from('payments').insert({ user_id: user().id, plan, amount_millimes: PLANS[plan].price * 1000, receipt_path: path, status: 'pending' });
        if (ins.error) {
          await sb.storage.from('receipts').remove([path]);
          err = /duplicate|payments_one_pending/i.test(ins.error.message) ? 'Tu as déjà un reçu en cours de vérification.' : "L'envoi a échoué. Réessaie. (détail : " + ins.error.message + ')';
        }
      }
      $('payBtn').disabled = false; $('payBtn').textContent = 'Envoyer le reçu';
      if (err) return showErr('payErr', err);
      $('dPay').close(); $('fPay').reset(); $('fname').textContent = 'Aucun fichier choisi';
      toast("Reçu envoyé. Ton accès s'ouvrira dès que nous l'aurons vérifié.");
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
    $('out').onclick = async () => { localStorage.removeItem(TK); await sb.auth.signOut(); $('dAcc').close(); location.href = './'; };

    if (sb) sb.auth.onAuthStateChange(ev => { if (ev === 'PASSWORD_RECOVERY') $('dPw').showModal(); });
  }

  let payRef = '';
  const bank = () => Object.assign({ rib: '', holder: '', bank: '', d17: '', whatsapp: '' }, cfg.PAYMENT || {});
  function paintBank() {
    const plan = document.querySelector('input[name=pl]:checked').value, b = bank();
    const set = !!b.rib && !/VOTRE/i.test(b.rib);
    const ref = `<b class="ref">${payRef || '…'}</b>`;
    $('bankBox').innerHTML = set
      ? `<p><b>1. Paie ${PLANS[plan].price} DT</b>, au choix :</p>
<p class="meth"><b>A. Virement bancaire</b></p><dl><dt>Bénéficiaire</dt><dd>${b.holder}</dd><dt>RIB</dt><dd class="rib">${b.rib}</dd>${b.bank ? `<dt>Banque</dt><dd>${b.bank}</dd>` : ''}</dl>
${b.d17 ? `<p class="meth"><b>B. D17</b></p><dl><dt>Numéro</dt><dd class="rib">${b.d17}</dd><dt>Bénéficiaire</dt><dd>${b.holder}</dd></dl>` : ''}
<p>Écris cette référence dans le <b>motif</b> du paiement : ${ref}</p>
<details class="howref"><summary>Où écrire la référence ?</summary>
<p><b>Application bancaire :</b> le motif (ou libellé) se trouve sur l'écran où l'on saisit le bénéficiaire, le RIB et le montant, juste avant de confirmer. Écris seulement ${ref}, rien d'autre.</p>
<p><b>Si ta banque n'a pas ce champ, ou si tu paies au guichet ou par un agent :</b></p>
<ul><li>Au guichet : demande au conseiller d'écrire le code sur l'ordre de virement.</li><li>Poste ou autre voie : note le code à la main sur le reçu avant de le photographier.</li>${b.d17 ? `<li>D17 : écris le code dans le message du transfert s'il y a un champ pour cela, et paie depuis le numéro de téléphone de ton compte Fahhemni.</li>` : ''}</ul>
<p><b>Dans tous les cas, le code doit être lisible sur la photo du reçu.</b></p></details>
<p><b>2. Envoie le reçu</b> ci-dessous.</p>`
      : `<p class="err">Le RIB n'est pas encore renseigné dans public/js/config.js.</p>`;
    $('payBtn').disabled = !set;
  }
  function openProfile() { $('profErr').hidden = true; $('dProf').showModal(); }
  const myClass = () => (!admin && profile && profile.level && profile.section ? [profile.level, profile.section] : null);
  let afterAuth = null;
  function openAuth(cb) {
    afterAuth = cb || null;
    if (!sb) { toast("Le site n'est pas encore configuré : renseigne public/js/config.js."); return; }
    $('dAuth').showModal();
  }
  async function openAccount() {
    $('accInfo').textContent = [profile && profile.first_name ? (profile.first_name + ' ' + (profile.last_name || '')).trim() : null, profile && profile.level ? classLabel(profile.level, profile.section) : null, user().email].filter(Boolean).join(' · ');
    let t = "Pas d'abonnement actif.";
    if (sub) {
      const live = isActive();
      t = sub.plan === 'monthly'
        ? (live ? (sub.renew_reminder ? `Abonnement mensuel, 30 DT. Accès jusqu'au ${fmt(sub.active_until)}. Pour continuer, envoie un nouveau virement.` : `Abonnement mensuel résilié. Accès jusqu'au ${fmt(sub.active_until)}, sans renouvellement.`) : `Abonnement mensuel terminé le ${fmt(sub.active_until)}.`)
        : (live ? `Abonnement annuel, 130 DT. Accès jusqu'au ${fmt(sub.active_until)}.` : `Abonnement annuel terminé le ${fmt(sub.active_until)}.`);
    }
    $('accPlan').textContent = t;
    $('renew').textContent = isActive() ? 'Prolonger' : "S'abonner";
    $('renew').hidden = annualActive(); // un abonné annuel n'a rien à prolonger : une année suffit pour son niveau
    $('cancel').hidden = !(sub && sub.plan === 'monthly' && isActive() && sub.renew_reminder);
    $('resume').hidden = !(sub && sub.plan === 'monthly' && isActive() && !sub.renew_reminder);
    $('accPay').textContent = '';
    $('dAcc').showModal();
    const r = await sb.from('payments').select('status,created_at,admin_note').order('created_at', { ascending: false }).limit(1).maybeSingle();
    const p = r.data;
    if (p && p.status === 'pending') $('accPay').textContent = `Reçu envoyé le ${fmt(p.created_at)} : en attente de vérification.`;
    else if (p && p.status === 'rejected') $('accPay').textContent = `Dernier reçu refusé${p.admin_note ? ' : ' + p.admin_note : ''}. Tu peux en envoyer un nouveau.`;
  }
  async function checkout(type) {
    if (!user()) return openAuth(() => checkout(type));
    const r = await sb.from('payments').select('status').eq('status', 'pending').maybeSingle();
    if (r.data) { toast('Ton reçu est déjà en cours de vérification. Tu seras averti dès que ton accès sera ouvert.'); return; }
    const radio = document.querySelector(`input[name=pl][value=${type || 'annual'}]`);
    radio.checked = true;
    try { const q = await sb.rpc('my_payment_ref'); payRef = q.data || ''; } catch (e) { payRef = ''; }
    paintBank(); $('dPay').showModal();
  }

  function renderToc(el, filter, current, pick, tab) {
    const list = TOC[filter.level + '|' + filter.section] || [];
    const groups = [['Au programme de la classe', list.filter(e => !e.rev)], ["Révision : cours vus les années d'avant", list.filter(e => e.rev)]].filter(g => g[1].length);
    const row = (i, label, t, k) => `<li><button class="item" data-id="${i.id}" data-tab="${t}" data-ex="${k}" ${current === i.id && k === 0 && ((t === 'cours' && (!tab || tab === 'cours')) || (t === 'ex' && tab === 'ex')) ? 'aria-current="true"' : ''}><span class="t">${label}</span>${trialOn() && !isActive() && trial.lesson === i.id && t === 'cours' ? '<span class="free">Essai gratuit</span>' : ''}</button></li>`;
    el.innerHTML = groups.map(g => {
      const byChap = new Map();
      g[1].forEach(e => { const i = byId(e.id); if (!byChap.has(i.chapter)) byChap.set(i.chapter, []); byChap.get(i.chapter).push(i); });
      return `<h3 class="subject">${g[0]}</h3>` + [...byChap].map(([chap, items]) => `<div class="chap">${chap}</div><ul>` +
        items.map(i => row(i, 'Cours : ' + i.title, 'cours', 0) + row(i, 'Exercices corrigés (' + i.exLevels.length + ')', 'ex', 0)).join('') + '</ul>').join('');
    }).join('') || '<p>Aucune leçon pour ce choix.</p>';
    el.querySelectorAll('button.item').forEach(b => (b.onclick = () => pick(b.dataset.id, b.dataset.tab, +b.dataset.ex)));
  }

  // Activation automatique : tant qu'un élève connecté n'est pas abonné, on vérifie régulièrement
  // (et dès qu'il revient sur l'onglet) si l'admin a validé son reçu. Pas besoin de Ctrl+F5.
  let checking = false;
  async function watchActivation() {
    if (checking || !sb || !session || admin || isActive() || document.hidden) return;
    checking = true;
    try {
      const r = await sb.from('subscriptions').select('plan,active_until,renew_reminder').maybeSingle();
      if (r.data && new Date(r.data.active_until) > new Date()) {
        await refresh();
        toast('Ton abonnement est activé ! Tous les cours de ta classe sont ouverts.', 8000);
      }
    } catch (e) { /* réseau coupé : on réessaiera */ } finally { checking = false; }
  }
  async function watchSession() {
    if (!sb || !session || admin || document.hidden || !localStorage.getItem(TK)) return;
    if (!(await sessionStillMine())) await kickedOut();
  }
  // Fin d'abonnement : si la date de fin passe pendant que la page est ouverte, l'accès se ferme tout de suite.
  let wasActive = false, wasTrial = false;
  function watchExpiry() {
    const nowTrial = trialOn() && !isActive();
    if (nowTrial) paintHeader();                       // décompte
    if (wasTrial && !nowTrial && !isActive()) {
      paintHeader(); document.dispatchEvent(new Event('fh:plan'));
      if (trial) localStorage.setItem('fh-trial-alert', trial.ends_at);
      toast("Ton essai gratuit de 3 jours est terminé : le chapitre offert est fermé. Abonne-toi pour continuer (30 DT par mois ou 130 DT par an).", 12000);
    }
    wasTrial = nowTrial;
    const now = isActive();
    if (wasActive && !now) {
      paintHeader(); document.dispatchEvent(new Event('fh:plan'));
      toast("Ton abonnement est terminé : les cours sont fermés. Pour continuer, fais un nouveau paiement.", 10000);
    }
    wasActive = now;
  }
  setInterval(watchExpiry, 15000);
  document.addEventListener('fh:plan', () => { wasActive = isActive(); wasTrial = trialOn() && !isActive(); });
  setInterval(watchActivation, 10000);
  setInterval(watchSession, 20000);
  document.addEventListener('visibilitychange', watchSession);
  window.addEventListener('focus', watchSession);
  document.addEventListener('visibilitychange', watchActivation);
  window.addEventListener('focus', watchActivation);

  const ready = refresh();
  return { mount, user, annualActive, canRead, trial: () => trial, trialOn, subscription: () => sub, fmtDate: fmt, profile: () => profile, myClass, isAdmin: () => admin, classLabel, openAuth, checkout, renderToc, toast, isActive, ready, sb, configured: () => configured };
})();

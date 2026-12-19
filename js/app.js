const FH=(()=>{
  const K={u:'fh_user',p:'fh_plan'};
  const mem={};
  const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return k in mem?mem[k]:null}};
  const set=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const del=k=>{delete mem[k];try{localStorage.removeItem(k)}catch(e){}};
  const PLANS={monthly:{label:'Mensuel',price:30,days:30,unit:'mois'},annual:{label:'Annuel',price:100,days:365,unit:'an'}};
  const user=()=>get(K.u);
  const plan=()=>{const p=get(K.p);return p&&p.until>Date.now()?p:null};
  const toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),3200)};
  let afterAuth=null;
  function paintHeader(){
    const b=document.getElementById('acct'); if(!b)return;
    const u=user();
    b.textContent=u?(plan()?'Mon compte (abonné)':'Mon compte'):'Connexion';
    b.onclick=()=>u?openAccount():openAuth();
  }
  function mount(){
    document.body.insertAdjacentHTML('beforeend',`
<div id="toast" role="status" aria-live="polite"></div>
<dialog id="dAuth"><form method="dialog" id="fAuth"><h2>Connexion</h2><p>Entre ton e-mail pour créer ton compte ou te reconnecter.</p>
<label for="em">Adresse e-mail</label><input id="em" type="email" required autocomplete="email" placeholder="prenom@exemple.com">
<p class="demo">Version de démonstration : le compte reste sur cet appareil.</p>
<div class="row"><button type="button" class="btn ghost small" data-close>Annuler</button><button class="btn small">Continuer</button></div></form></dialog>
<dialog id="dPay"><form method="dialog" id="fPay"><h2>Choisis ton abonnement</h2>
<label class="radio"><input type="radio" name="pl" value="annual" checked> <span><b>Annuel : 100 DT</b><br><small>8,33 DT par mois, 260 DT d'économie</small></span></label>
<label class="radio"><input type="radio" name="pl" value="monthly"> <span><b>Mensuel : 30 DT</b><br><small>Annulable à tout moment</small></span></label>
<p class="terms">Paiement sécurisé par carte bancaire tunisienne ou e-DINAR. Le mensuel se renouvelle chaque mois et se résilie à tout moment depuis « Mon compte ». L'annuel ne se renouvelle pas automatiquement.</p>
<p class="demo">Version de démonstration : aucun paiement réel n'est effectué.</p>
<div class="row"><button type="button" class="btn ghost small" data-close>Annuler</button><button class="btn small" id="payBtn">Payer 100 DT</button></div></form></dialog>
<dialog id="dAcc"><h2>Mon compte</h2><p id="accInfo"></p><p id="accPlan"></p><div class="row wrap-row"><button class="btn ghost small" data-close>Fermer</button><button class="btn ghost small" id="cancel" hidden>Résilier l'abonnement</button><button class="btn ghost small" id="resume" hidden>Reprendre l'abonnement</button><button class="btn small" id="out">Se déconnecter</button></div></dialog>
<dialog id="dCancel"><h2>Résilier l'abonnement mensuel ?</h2><p id="cancelTxt"></p><p class="demo">Version de démonstration : aucune facturation réelle.</p><div class="row"><button class="btn ghost small" data-close>Garder l'abonnement</button><button class="btn small" id="cancelOk">Confirmer la résiliation</button></div></dialog>`);
    document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
    document.getElementById('fAuth').onsubmit=e=>{set(K.u,{email:document.getElementById('em').value});paintHeader();toast('Connecté');const f=afterAuth;afterAuth=null;if(f)f()};
    const radios=document.querySelectorAll('input[name=pl]');
    radios.forEach(r=>r.onchange=()=>{document.getElementById('payBtn').textContent='Payer '+PLANS[r.value].price+' DT'});
    document.getElementById('fPay').onsubmit=()=>{
      const v=document.querySelector('input[name=pl]:checked').value;
      set(K.p,{type:v,until:Date.now()+PLANS[v].days*864e5,renew:v==='monthly'});paintHeader();toast('Abonnement activé');
      document.dispatchEvent(new Event('fh:plan'));
    };
    const fmt=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
    document.getElementById('cancel').onclick=()=>{const p=plan();document.getElementById('cancelTxt').textContent="Tu gardes l'accès à tous les cours jusqu'au "+fmt(p.until)+". Après cette date, tu ne seras plus facturé et l'accès s'arrête.";document.getElementById('dAcc').close();document.getElementById('dCancel').showModal()};
    document.getElementById('cancelOk').onclick=()=>{const p=plan();set(K.p,{...p,renew:false});document.getElementById('dCancel').close();toast("Abonnement résilié. Accès jusqu'au "+fmt(p.until));};
    document.getElementById('resume').onclick=()=>{const p=plan();set(K.p,{...p,renew:true});document.getElementById('dAcc').close();toast('Abonnement repris');};
    document.getElementById('out').onclick=()=>{del(K.u);del(K.p);document.getElementById('dAcc').close();paintHeader();toast('Déconnecté');document.dispatchEvent(new Event('fh:plan'))};
    paintHeader();
  }
  function openAuth(cb){afterAuth=cb||null;document.getElementById('dAuth').showModal()}
  function openAccount(){
    const p=plan(),fmt=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
    document.getElementById('accInfo').textContent=user().email;
    let t="Pas d'abonnement actif.";
    if(p){t=p.type==='monthly'?(p.renew?`Abonnement mensuel, 30 DT par mois. Prochain renouvellement le ${fmt(p.until)}.`:`Abonnement mensuel résilié. Accès jusqu'au ${fmt(p.until)}, sans renouvellement.`):`Abonnement annuel, 100 DT. Accès jusqu'au ${fmt(p.until)}.`}
    document.getElementById('accPlan').textContent=t;
    document.getElementById('cancel').hidden=!(p&&p.type==='monthly'&&p.renew);
    document.getElementById('resume').hidden=!(p&&p.type==='monthly'&&!p.renew);
    document.getElementById('dAcc').showModal()}
  function checkout(type){
    const go=()=>{const r=document.querySelector(`input[name=pl][value=${type||'annual'}]`);r.checked=true;r.dispatchEvent(new Event('change'));document.getElementById('dPay').showModal()};
    user()?go():openAuth(go);
  }
  function renderToc(el,filter,current,pick,tab){
    const list=TOC[filter.level+'|'+filter.section]||[];
    const groups=[['Au programme de la classe',list.filter(e=>!e.rev)],['Révision : cours vus les années d\'avant',list.filter(e=>e.rev)]].filter(g=>g[1].length);
    const row=(i,label,meta,tg,t,k)=>`<li><button class="item" data-id="${i.id}" data-tab="${t}" data-ex="${k}" ${current===i.id&&k===0&&((t==='cours'&&(!tab||tab==='cours'))||(t==='ex'&&tab==='ex'))?'aria-current="true"':''}><span class="t">${label}</span>${tg}<span class="dots" aria-hidden="true"></span><span class="meta">${meta}</span></button></li>`;
    el.innerHTML=groups.map(g=>`<h3 class="subject">${g[0]}</h3>`+g[1].map(e=>{
      const i=byId(e.id);
      const tg=i.free?'<span class="tag free">Gratuit</span>':'';
      return `<div class="chap">${i.chapter}</div><ul>`+row(i,'Cours : '+i.title,i.min+' min',tg,'cours',0)+i.ex.map((x,k)=>row(i,'Série '+(k+1)+' ['+x.lvl+']','corrigée','','ex',k)).join('')+'</ul>';
    }).join('')).join('')||'<p>Aucune leçon pour ce choix.</p>';
    el.querySelectorAll('button.item').forEach(b=>b.onclick=()=>pick(b.dataset.id,b.dataset.tab,+b.dataset.ex));
  }
  return {mount,user,plan,openAuth,checkout,renderToc,toast,isActive:()=>!!plan()};
})();

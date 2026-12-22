FH.mount();
const escH=t=>String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const q=new URLSearchParams(location.search);
const st={level:'3',section:'info',id:null,tab:'cours'};
const first=byId(q.get('lesson'))||byId('info-tableaux');
st.id=first.id;[st.level,st.section]=locate(first.id);if(q.get('tab'))st.tab=q.get('tab');
const fl=document.getElementById('fl'),fs=document.getElementById('fs'),toc=document.getElementById('toc'),rd=document.getElementById('reader');
fl.innerHTML=LEVELS.map(l=>`<option value="${l.id}">${l.label}</option>`).join('');
function fillSections(){const s=SECTIONS.filter(x=>x.levels.includes(st.level));if(!s.some(x=>x.id===st.section))st.section=s[0].id;fs.innerHTML=s.map(x=>`<option value="${x.id}">${x.label}</option>`).join('');fs.value=st.section}
fl.onchange=()=>{st.level=fl.value;fillSections();pickDefault();render()};
fs.onchange=()=>{st.section=fs.value;pickDefault();render()};
function pickDefault(){const l=(TOC[st.level+'|'+st.section]||[])[0];st.id=l?l.id:null;st.tab='cours'}
const noteHtml=n=>`<p class="note ${n.t==='warn'?'warn':n.t==='trick'?'trick':''}" dir="rtl" lang="ar">${n.text}</p>`;
function ficheHtml(l){
  const f=l.fiche;
  if(f.sections){
    return `<article class="fiche" id="fiche"><h2>Fiche de révision : ${l.title}</h2>`+f.sections.map((x,i)=>`<section class="fs"><h3><span class="num">${i+1}</span>${x.h}</h3>${x.html}</section>`).join('')+
    `<section class="fpieges"><h3><span class="num bang">!</span>Les pièges les plus fréquents</h3><ol>${f.pieges.map(p=>`<li>${p}</li>`).join('')}</ol></section><p class="noprint" style="margin-top:22px"><button class="btn small" onclick="window.print()">Imprimer la fiche</button></p></article>`}
  return `<article class="fiche" id="fiche"><h2>Fiche de révision : ${l.title}</h2><h4>À retenir</h4><ul>${f.points.map(p=>`<li>${p}</li>`).join('')}</ul><div class="formula">${f.formula}</div><h4>Pièges</h4><ul class="pieges">${f.pieges.map(p=>`<li>${p}</li>`).join('')}</ul><p class="noprint" style="margin-top:22px"><button class="btn small" onclick="window.print()">Imprimer la fiche</button></p></article>`}
// Blocs en paysage : un texte long se répartit sur deux colonnes quand la carte est assez large
function fitCols(){
  rd.querySelectorAll('.row-b .print-col').forEach(c=>c.classList.remove('cols2'));
  rd.querySelectorAll('.row-b .print-col').forEach(c=>{if(c.clientWidth>=600&&c.scrollHeight>300&&!c.querySelector('table,.dual,pre,figure'))c.classList.add('cols2')});
}
let rz;window.addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(fitCols,150)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitCols);
let cache={};
async function loadContent(id){
  if(cache[id])return cache[id];
  if(!FH.isActive()&&!FH.isAdmin()){ // essai gratuit : lecture par une fonction qui retire la fiche de révision
    const t=await FH.sb.rpc('trial_lesson_content',{p_id:id});
    if(t.error||!t.data)return null;
    cache[id]=t.data;return cache[id];
  }
  const r=await FH.sb.from('lessons').select('content').eq('id',id).maybeSingle();
  if(r.error||!r.data)return null;
  cache[id]=r.data.content;return cache[id];
}
async function render(){
  if(window.__simStop)window.__simStop();
  fl.value=st.level;fillSections();
  FH.renderToc(toc,st,st.id,(id,t,k)=>{st.id=id;st.tab=t||'cours';render();history.replaceState(null,'','?lesson='+id);const e=document.getElementById('ex'+k);if(st.tab==='ex'&&e)e.scrollIntoView({block:'start'});else window.scrollTo({top:0})},st.tab);
  const meta=byId(st.id);
  const l=meta;
  if(!l){rd.innerHTML=`<div class="empty"><h2>Les leçons de cette section arrivent</h2><p>Choisis une autre classe ou une autre section dans le sommaire. Les chapitres marqués « bientôt » seront publiés au fil de l'année.</p></div>`;return}
  const ok=FH.canRead(st.id);
  const head=`<div class="rh"><div class="crumb">Informatique · ${meta.chapter}</div><h1>${meta.title}</h1></div>`;
  if(!ok){rd.innerHTML=head+`<div class="lock"><h2>${FH.subscription()?'Ton abonnement est terminé':(FH.trial()&&!FH.trialOn()?'Ton essai gratuit est terminé':'Ce chapitre est réservé aux abonnés')}</h2>${FH.subscription()?`<p>Ton accès s'est arrêté le ${FH.fmtDate(FH.subscription().active_until)}. Tes cours sont fermés, même si ta classe est déjà enregistrée. Pour y accéder de nouveau, fais un nouveau paiement : l'accès se rouvre dès que ton reçu est validé.</p>`:(FH.trial()&&!FH.trialOn()?`<p>Tes 3 jours d'essai gratuit sont passés : le chapitre offert est fermé. Abonne-toi pour ouvrir tous les cours de ta classe.</p>`:(FH.trialOn()&&byId(FH.trial().lesson)?`<p>Pendant ton essai gratuit, seul le chapitre « <a href="?lesson=${FH.trial().lesson}">${byId(FH.trial().lesson).title}</a> » est ouvert. Abonne-toi pour débloquer celui-ci et tous les autres.</p>`:''))}<p>Il contient ${meta.nBlocks} blocs de cours avec leurs notes en darija, ${meta.exLevels.length} exercices corrigés (en algorithme et en Python), une fiche de révision détaillée imprimable et, selon le chapitre, un simulateur pas à pas.</p><p>L'abonnement annuel coûte 130 DT, soit 10,83 DT par mois. Le mensuel coûte 30 DT pour 30 jours.</p><p style="display:flex;gap:12px;flex-wrap:wrap;margin:0"><button class="btn" id="b1">S'abonner pour 130 DT par an</button><button class="btn ghost" id="b2">30 DT par mois</button></p></div>`;
    document.getElementById('b1').onclick=()=>FH.checkout('annual');document.getElementById('b2').onclick=()=>FH.checkout('monthly');return}
  rd.innerHTML=head+'<p class="empty">Chargement du cours…</p>';
  const c=await loadContent(st.id);
  if(st.id!==meta.id)return;
  if(!c){rd.innerHTML=head+'<div class="empty"><h2>Le cours ne se charge pas</h2><p>Vérifie ta connexion, puis recharge la page. Si ton abonnement vient d\'être activé, patiente une minute.</p></div>';return}
  Object.assign(l,{blocks:c.blocks,ex:c.ex,fiche:c.fiche,py:c.py});
  const trialOnly=!FH.isActive()&&!FH.isAdmin();
  rd.classList.toggle('trialonly',trialOnly);
  const tabs=[['cours','Cours expliqué'],['ex','Exercices corrigés'],...(SIMS[l.id]?[['sim','Pas à pas']]:[]),['fiche',trialOnly?'Fiche de révision 🔒':'Fiche de révision']];
  let body;
  if(st.tab==='cours')body=l.blocks.concat(l.py?[{h:'Le même en Python',py:l.py}]:[]).map(b=>`<div class="row-b"><div class="print-col"><h3>${b.h}</h3>${b.py?'<pre>'+b.py.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</pre>':b.html}</div><div class="margin-col">${noteHtml(b.py?{t:'idea',text:'هذا نفس الخوارزمية، كان بالكلمات متاع Python. في Python الindices يبداو من 0.'}:b.note)}</div></div>`).join('');
  else if(st.tab==='ex')body=l.ex.map((e,i)=>{
    const dual=e.algo||e.py;
    const corr=dual?`<div class="ctabs"><button type="button" aria-pressed="true" data-p="a">${escH(e.t1||'Algorithme')}</button><button type="button" aria-pressed="false" data-p="p">${escH(e.t2||'Python')}</button></div><pre class="cpane" data-p="a">${escH(e.algo||'')}</pre><pre class="cpane" data-p="p" hidden>${escH(e.py||'')}</pre>`:`<div>${e.a||''}</div>`;
    return `<article class="exo" id="ex${i}"><h3>Exercice ${i+1} <span class="tag pro">${escH(e.lvl)}</span></h3><div class="print-col">${e.q}</div><details><summary>Voir la correction</summary><div class="print-col corr">${corr}</div></details></article>`}).join('');
  else if(st.tab==='sim')body='<div id="sim"></div>';
  else body=trialOnly?`<div class="lock"><h2>La fiche de révision est réservée aux abonnés</h2><p>Pendant l'essai gratuit, tu peux lire le cours et faire les exercices corrigés de ce chapitre. La fiche de révision imprimable s'ouvre avec l'abonnement.</p><p style="display:flex;gap:12px;flex-wrap:wrap;margin:0"><button class="btn" id="fb1">S'abonner pour 130 DT par an</button><button class="btn ghost" id="fb2">30 DT par mois</button></p></div>`:ficheHtml(l);
  rd.innerHTML=head+`<div class="tabs" role="tablist">${tabs.map(t=>`<button role="tab" aria-selected="${st.tab===t[0]}" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>`+body;
  if(trialOnly&&st.tab==='fiche'){const a=document.getElementById('fb1'),c=document.getElementById('fb2');if(a)a.onclick=()=>FH.checkout('annual');if(c)c.onclick=()=>FH.checkout('monthly')}
  rd.querySelectorAll('[role=tab]').forEach(b=>b.onclick=()=>{st.tab=b.dataset.t;render()});
  rd.querySelectorAll('.ctabs button').forEach(b=>b.onclick=()=>{const box=b.closest('.corr');box.querySelectorAll('.ctabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));box.querySelectorAll('.cpane').forEach(pn=>pn.hidden=pn.dataset.p!==b.dataset.p)});
  if(st.tab==='sim')mountSim(l);
  fitCols();
}
document.addEventListener('fh:plan',()=>{cache={};applyClass();render()});
function applyClass(){
  const mc=FH.myClass(),box=document.getElementById('myclass'),filters=document.querySelector('.filters');
  box.hidden=!mc;filters.hidden=!!mc;
  if(mc){
    box.innerHTML='Ta classe : <b>'+FH.classLabel(mc[0],mc[1])+'</b>';
    st.level=mc[0];st.section=mc[1];
    if(!(TOC[mc.join('|')]||[]).some(e=>e.id===st.id))pickDefault();
  }
}
FH.ready.then(()=>{applyClass();render()});

function mountSim(l){
  const S=SIMS[l.id],root=document.getElementById('sim');let fr=[],k=0,timer=null,speed=1;
  const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  root.innerHTML=`<div class="sim"><div class="sim-head"><span class="badge">Pas à pas</span><b>${S.title}</b></div>
   <div class="sim-grid"><div class="sim-main"><div id="sv"></div>
    <div class="sctl noprint"><button class="ib" id="s0" aria-label="Début">⏮</button><button class="ib" id="s1" aria-label="Étape précédente">◀</button><button class="btn small" id="sp">Lecture</button><button class="ib" id="s2" aria-label="Étape suivante">▶|</button>
    </div>
    <form class="sin noprint" id="sf">${S.inputs.map((x,i)=>`<label>${x.label} <input id="si${i}" value="${x.def}" size="${Math.max(6,x.def.length+2)}" inputmode="numeric"></label>`).join('')}<button class="btn small ghost">Essayer</button></form><p class="sinfo" id="sinfo" aria-live="polite"></p></div>
   <pre class="sim-code" id="sc" aria-label="Algorithme">${S.code.map((c,i)=>`<span class="cl" data-i="${i}">${esc(c)||' '}</span>`).join('')}</pre></div></div>`;
  const sv=document.getElementById('sv'),sp=document.getElementById('sp');
  function paint(){
    const f=fr[k];if(!f)return;
    let h='';
    if(f.a){const all=f.done===true;h+='<div class="cells2">'+f.a.map((v,i)=>{const c=[(f.hi||{})[i]||'',(Array.isArray(f.done)&&f.done.includes(i))||all?'done':'',(f.dim||[]).includes(i)?'dim':''].join(' ');return `<div class="sc ${c}"><span class="mk">${(f.lab||{})[i]||''}</span><b>${v}</b><i>T[${i}]</i></div>`}).join('')+'</div>'}
    if(f.list)h+=`<div class="lst"><em>${f.listLabel||''}</em>${f.list.map(v=>`<span class="sc done"><b>${v}</b></span>`).join('')}</div>`;
    if(f.vars)h+='<div class="vrs">'+Object.entries(f.vars).map(([a,b])=>`<span class="vr"><i>${a}</i> ${b}</span>`).join('')+'</div>';
    h+=`<p class="note sm" dir="rtl" lang="ar">${esc(f.ar||'')}</p><p class="frm">${esc(f.fr||'')}</p>`;
    sv.innerHTML=h;
    document.querySelectorAll('#sc .cl').forEach(e=>e.classList.toggle('on',+e.dataset.i===f.line));
    const st=Object.entries(f.stats||{}).map(([a,b])=>`${a} : <b>${b}</b>`).join(' · ');
    document.getElementById('sinfo').innerHTML=`${st}${st?' · ':''}Étape ${k+1} / ${fr.length}`;
  }
  function stop(){clearInterval(timer);timer=null;sp.textContent=k>=fr.length-1?'Revoir':'Lecture'}
  function play(){if(k>=fr.length-1)k=0;sp.textContent='Pause';paint();clearInterval(timer);timer=setInterval(()=>{if(k>=fr.length-1){stop();return}k++;paint();if(k>=fr.length-1)stop()},1500/speed)}
  function build(){
    stop();const vals=S.inputs.map((x,i)=>x.parse(document.getElementById('si'+i).value));
    if(vals.some((v,i)=>!v.length||(S.inputs[i].min&&v.length<S.inputs[i].min))){sv.innerHTML='<p class="note sm" dir="rtl">دخّل أرقام صحيحة (فاصلة بينهم فراغ).</p><p class="frm">Entre des nombres entiers séparés par des espaces (au moins 2 pour un tableau).</p>';return}
    fr=S.gen(vals);k=0;paint();sp.textContent='Lecture'}
  document.getElementById('sf').onsubmit=e=>{e.preventDefault();build();play()};
  sp.onclick=()=>timer?stop():play();
  document.getElementById('s0').onclick=()=>{stop();k=0;paint()};
  document.getElementById('s1').onclick=()=>{stop();k=Math.max(0,k-1);paint()};
  document.getElementById('s2').onclick=()=>{stop();k=Math.min(fr.length-1,k+1);paint()};
  window.__simStop=()=>clearInterval(timer);
  build();
}

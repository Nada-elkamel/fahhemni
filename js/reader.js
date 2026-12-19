FH.mount();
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
function videoHtml(l){return `<div class="boardwrap"><div class="ctl noprint"><label>Problème <select id="bk">${l.ex.map((e,i)=>`<option value="${i}">Série ${i+1} [${e.lvl}]</option>`).join('')}</select></label><button class="btn small" id="bp">Lire</button><button class="btn small ghost" id="br">Recommencer</button><label>Vitesse <select id="bs"><option value="0.7">Lente</option><option value="1" selected>Normale</option><option value="1.6">Rapide</option></select></label><span class="prog" aria-hidden="true"><i id="bpr"></i></span></div><div class="board" id="board" aria-label="Problème résolu à la main, étape par étape"></div><p class="cap">Animation : un problème du programme résolu à la main, étape par étape, avec le commentaire en darija. La vidéo filmée stylo en main viendra la remplacer.</p></div>`}
const DAR={
'info-operations':['نستعملو div للخارج وmod للباقي: 17 = 5 × 3 + 2.','نقسمو على 3600 للساعات، والباقي نقسموه على 60 للدقايق، وآخر باقي هو الثواني.'],
'info-sp-chaine':['نمشيو على الحروف الكل، وكل ما نلقاو فراغ نزيدو 1 للعدّاد.','نقراو الحروف من الأول للآخر، وكل حرف نلصقوه في يسار r. هكّا الشاينة تطلع مقلوبة.'],
'info-controle':['نختبرو n > 0، وبعدها n < 0، وإلا يبقى صفر.','نفرضو a هو الأكبر، وكل ما نلقاو قيمة أكبر نبدّلو m.'],
'info-pour':['i يمشي من 1 لـ 10 ونطبعو 7 × i.','نعدّو كل i يقسم n بلا باقي. العدّاد c يزيد مع كل قاسم.'],
'info-tableaux':['نقراو القيمة، نحطوها في T[i]، ونزيدوها في s في نفس الدورة.','نمشيو على الكاسات الكل ونعدّو اللي أكبر من 0.'],
'info-tant-que':['نقراو n، وكان ما يناسبش الشرط نعاودو القراءة.','ناخذو آخر رقم بـ mod 10، نزيدوه في s، وبعدها نحذفوه بـ div 10.'],
'info-sous-programmes':['الfonction ترجّع النتيجة بـ Retourner.','نبنيو max3 بـ max2 مرتين، بلا ما نعاودو الكود.'],
'info-sp-tableau':['s يبدا بـ 0، وفي كل دورة نزيدو T[i].','نفس posmax، كان نبدّلو > بـ <.'],
'info-arith':['Euclide: نقسّمو ونعاودو بـ (b، الباقي) حتى الباقي يولي صفر.','نحسبو مجموع القواسم الأصغر من n ونقارنوه بـ n.'],
'info-recherche':['كل مرة نقسّمو المجال على 2: log₂ متاع 1000 يعطي تقريبا 10.','كي نلقاو x نرجّعو الposition، وكان الboucle كملت بلا ما نلقاوه نرجّعو 0.'],
'info-tri-bulles':['نقارنو كل جوج جيران، ونبدّلو كان مرتبين غالط. الأكبر يطلع للآخر.','كان نبدّلو الشرط من > لـ < يتّرتب التابلو بالعكس.'],
'info-tri-selection':['نلقاو أصغر قيمة ونبدّلوها مع الكاسة الأولى.','تبديل واحد في كل دورة، يعني n − 1 تبديل على الأكثر.'],
'info-tri-insertion':['ناخذو x، نزحزحو الأكبر منو لليمين، ونحطو x في البلاصة الفارغة.','كان التابلو تقريبا مرتب، الزحزحة تكون قليلة، علاهذا السريع.'],
'info-bac-matrices':['نخلقو المصفوفة بـ for داخل list، باش كل سطر يكون مختلف.','القطر هو M[i][i]: نفس نمرة السطر ونمرة العمود.'],
'info-qt':['الsignal متاع الزر هو clicked.','text() يرجّع نص، علاهذا نحوّلوه بـ int.'],
'info-bases':['نقسّمو على 2 ونقراو الباقي من الآخر للأول.','طريقة Horner: s = s × 2 + الرقم الجديد، في كل دورة.'],
'info-enreg':['نعرّفو الtype بالحقول متاعو قبل ما نخلقو المتغير.','نقارنو T[i].prix ونحفظو الposition، وفي الآخر نرجّعو T[p].nom.'],
'info-recur':['كل حدّ يتحسب من الحدّ اللي قبلو: u₁ = 3 × 2 − 1 = 5.','ما نعرفوش عدد الدورات، علاهذا نستعملو Tant que حتى u يوصل 1000.'],
'info-approx':['كل مرة المجال يتقسم على 2، ونوقفو كي يولي صغير بقد eps.','نحبو 2⁻ᵏ ≤ 10⁻³، وهذا يعطي k = 10.'],
'info-fichiers':['نفتحو الfichier بمود "w"، نكتبو، وفي الآخر نسكّرو.','نقراو ligne بligne ونعدّو كل واحدة.'],
'info-access-1':['كل enregistrement لازم يتعرّف بقيمة ما تتعاودش: هذي الclé primaire.','IdEleve في Notes هو المفتاح الأجنبي اللي يربط التلميذ بأعدادو.'],
'info-access-2':['WHERE يختار السطور اللي نحبّو.','نعملو GROUP BY بالقسم، وAvg يحسب المعدّل لكل قسم.'],
'info-access-3':['UPDATE يبدّل الداتا الكل. جرّب الشرط بـ SELECT قبل.','نختارو الfichier، نراجعو الأسماء والأنواع، ونسمّيو الجدول.'],
'info-export':['في Excel بالفرنسية الséparateur هو ;.','نكتبو sep=";" وencoding="utf-8" باش الحروف تتقرا مليح.'],
'info-pandas-1':['head() تشوف بيها أول 5 سطور.','shape يعطيك (عدد السطور، عدد الأعمدة).'],
'info-pandas-2':['الشرط داخل df[ ] يختار السطور اللي تناسب.','نزيدو عمود، وبعدها نرتبو بـ sort_values.'],
'info-pandas-3':['mean() تحسب المعدّل.','نعملو groupby وsum، وبعدها plot بـ kind="bar".']};
function buildSteps(l,k){
  const D=new DOMParser(),e=l.ex[k],st=[];
  const dom=h=>D.parseFromString('<body>'+h+'</body>','text/html').body;
  const clean=t=>t.replace(/\s+/g,' ').trim();
  st.push({k:'title',t:l.title+' : problème '+(k+1)+' ['+e.lvl+']'});
  st.push({k:'h',t:'Énoncé'});
  const qb=dom(e.q);if(qb.querySelector('p,pre'))qb.querySelectorAll('p,pre').forEach(n=>st.push(n.tagName==='PRE'?{k:'code',t:n.textContent}:{k:'p',t:clean(n.textContent)}));else st.push({k:'p',t:clean(qb.textContent)});
  st.push({k:'note',n:'idea',t:(DAR[l.id]||[])[k]||'نقرا الénoncé مليح ونحدّدو شنوة المطلوب.'});
  st.push({k:'h',t:'Solution'});
  dom(e.a).children&&[...dom(e.a).children].forEach(n=>{
    if(n.tagName==='PRE')st.push({k:'code',t:n.textContent});
    else clean(n.textContent).split(/(?<=[.:])\s+/).filter(Boolean).forEach(x=>st.push({k:'p',t:x}));
  });
  return st;
}
function mountBoard(l){
  const root=document.getElementById('board');if(!root)return;
  let i=0,playing=false,cur=[],running=false,speed=1,steps=[],els=[],gen=0;
  const bp=document.getElementById('bp'),pr=document.getElementById('bpr'),sk=document.getElementById('bk');
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  function load(){
    gen++;playing=false;cur.forEach(a=>a.cancel());cur=[];running=false;i=0;pr.style.width='0';bp.textContent='Lire';root.innerHTML='';
    steps=buildSteps(l,+sk.value);
    els=steps.map(s=>{const e=document.createElement(s.k==='code'?'pre':'div');e.className='bl '+s.k+(s.n?' '+s.n:'');
      if(s.k==='note')e.setAttribute('dir','rtl');e.textContent=s.t;e.style.visibility='hidden';
      if(s.k!=='code'){const pen=document.createElement('span');pen.className='pen';pen.textContent='✎';e.appendChild(pen)}
      root.appendChild(e);return e});
  }
  async function run(){
    if(running)return;running=true;const my=gen;
    while(i<els.length&&my===gen){
      while(!playing&&my===gen)await sleep(120);
      if(my!==gen)return;
      const e=els[i],s=steps[i];e.style.visibility='visible';
      const rtl=s.k==='note',n=s.t.length,lines=(s.t.match(/\n/g)||[]).length+1;
      const dur=(s.k==='code'?Math.max(900,lines*600):Math.min(4500,Math.max(600,n*30)))/speed;
      const clip=s.k==='code'?[{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0 0)'}]:rtl?[{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0)'}]:[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}];
      const a1=e.animate(clip,{duration:dur,fill:'forwards',easing:s.k==='code'?'steps('+lines+')':'linear'});
      const pen=e.querySelector('.pen');let a2=null;
      if(pen){pen.style.opacity=1;a2=pen.animate(rtl?[{right:'100%'},{right:'0%'}]:[{left:'0%'},{left:'100%'}],{duration:dur,fill:'forwards',easing:'linear'})}
      cur=[a1,a2].filter(Boolean);
      e.scrollIntoView({block:'nearest',behavior:'smooth'});
      await Promise.all(cur.map(a=>a.finished.catch(()=>{})));
      if(my!==gen)return;
      if(pen)pen.style.opacity=0;
      i++;pr.style.width=(i/els.length*100)+'%';await sleep(320/speed);
    }
    if(my===gen){playing=false;bp.textContent='Revoir';running=false}
  }
  bp.onclick=()=>{
    if(i>=els.length){load()}
    playing=!playing;bp.textContent=playing?'Pause':'Lire';
    cur.forEach(a=>{try{playing?a.play():a.pause()}catch(e){}});
    run();
  };
  document.getElementById('br').onclick=()=>{load();playing=true;bp.textContent='Pause';run()};
  sk.onchange=load;
  document.getElementById('bs').onchange=e=>{speed=+e.target.value};
  window.__boardStop=()=>{gen++;playing=false};
  load();
}
function ficheHtml(l){const f=l.fiche;return `<article class="fiche" id="fiche"><h2>Fiche de révision : ${l.title}</h2><h4>À retenir</h4><ul>${f.points.map(p=>`<li>${p}</li>`).join('')}</ul><div class="formula">${f.formula}</div><h4>Pièges</h4><ul class="pieges">${f.pieges.map(p=>`<li>${p}</li>`).join('')}</ul><p class="noprint" style="margin-top:22px"><button class="btn small" onclick="window.print()">Imprimer la fiche</button></p></article>`}
function render(){
  if(window.__boardStop)window.__boardStop();if(window.__simStop)window.__simStop();
  fl.value=st.level;fillSections();
  FH.renderToc(toc,st,st.id,(id,t,k)=>{st.id=id;st.tab=t||'cours';render();history.replaceState(null,'','?lesson='+id);const e=document.getElementById('ex'+k);if(st.tab==='ex'&&e)e.scrollIntoView({block:'start'});else window.scrollTo({top:0})},st.tab);
  const l=byId(st.id);
  if(!l){rd.innerHTML=`<div class="empty"><h2>Les leçons de cette section arrivent</h2><p>Choisis une autre classe ou une autre section dans le sommaire. Les chapitres marqués « bientôt » seront publiés au fil de l'année.</p></div>`;return}
  const ok=l.free||FH.isActive();
  const head=`<div class="rh"><div class="crumb">${l.subject} · ${l.chapter}</div><h1>${l.title}</h1></div>`;
  if(!ok){rd.innerHTML=head+`<div class="lock"><h2>Ce chapitre est réservé aux abonnés</h2><p>Il contient ${l.blocks.length} blocs de cours avec leurs notes en darija, ${l.ex.length} séries d'exercices corrigées, une fiche de révision imprimable et, selon le chapitre, un simulateur pas à pas. Environ ${l.min} minutes.</p><p>L'abonnement annuel coûte 100 DT, soit 8,33 DT par mois. Le mensuel coûte 30 DT.</p><p style="display:flex;gap:12px;flex-wrap:wrap;margin:0"><button class="btn" id="b1">S'abonner pour 100 DT par an</button><button class="btn ghost" id="b2">30 DT par mois</button></p></div>`;
    document.getElementById('b1').onclick=()=>FH.checkout('annual');document.getElementById('b2').onclick=()=>FH.checkout('monthly');return}
  const tabs=[['cours','Cours expliqué'],['ex','Exercices corrigés'],...(SIMS[l.id]?[['sim','Pas à pas']]:[]),['fiche','Fiche de révision']];
  let body;
  if(st.tab==='cours')body=l.blocks.concat(l.py?[{h:'Le même en Python',py:l.py}]:[]).map(b=>`<div class="row-b"><div class="print-col"><h3>${b.h}</h3>${b.py?'<pre>'+b.py.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</pre>':b.html}</div><div class="margin-col">${noteHtml(b.py?{t:'idea',text:'هذا نفس الخوارزمية، كان بالكلمات متاع Python. في Python الindices يبداو من 0.'}:b.note)}</div></div>`).join('');
  else if(st.tab==='ex')body=l.ex.map((e,i)=>`<article class="exo" id="ex${i}"><h3>Série ${i+1} <span class="tag pro">${e.lvl}</span></h3><div class="print-col">${e.q}</div><details><summary>Voir la correction</summary><div class="print-col">${e.a}</div></details></article>`).join('');
  else if(st.tab==='sim')body='<div id="sim"></div>';
  else if(st.tab==='fiche')body=ficheHtml(l);else body=videoHtml(l);
  rd.innerHTML=head+`<div class="tabs" role="tablist">${tabs.map(t=>`<button role="tab" aria-selected="${st.tab===t[0]}" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>`+body;
  rd.querySelectorAll('[role=tab]').forEach(b=>b.onclick=()=>{st.tab=b.dataset.t;render()});
  if(st.tab==='video')mountBoard(l);
  if(st.tab==='sim')mountSim(l);
}
document.addEventListener('fh:plan',render);
render();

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
    if(f.a){const all=f.done===true;h+='<div class="cells2">'+f.a.map((v,i)=>{const c=[(f.hi||{})[i]||'',(Array.isArray(f.done)&&f.done.includes(i))||all?'done':'',(f.dim||[]).includes(i)?'dim':''].join(' ');return `<div class="sc ${c}"><span class="mk">${(f.lab||{})[i]||''}</span><b>${v}</b><i>T[${i+1}]</i></div>`}).join('')+'</div>'}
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

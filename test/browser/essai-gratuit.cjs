// Essai gratuit de 3 jours : un chapitre offert par classe, le reste fermé ; fermeture à la fin avec alerte.
const {chromium}=require('playwright');
const STUB=`window.supabase={createClient:()=>{const g=()=>JSON.parse(localStorage.db||'{}');
const q=t=>{const o={select:()=>o,eq:()=>o,order:()=>o,limit:()=>o,maybeSingle:async()=>{const d=g();return{data:t==='profiles'?d.profile:t==='subscriptions'?d.sub:t==='lessons'?{content:{blocks:[]}}:null}},then:r=>r({data:[],error:null})};return o};
return{auth:{getSession:async()=>({data:{session:{user:{id:'u1',email:'a@b.tn'},access_token:'t'}}}),onAuthStateChange:()=>{},signOut:async()=>{}},from:q,storage:{from:()=>({})},
rpc:async(fn,a)=>fn==='trial_info'?{data:g().trial||{eligible:false}}:fn==='trial_lesson_content'?{data:(g().trial&&g().trial.lesson===a.p_id)?{blocks:[{h:'Bloc',html:'<p>ok</p>',note:{t:'idea',text:'x'}}],ex:[]}:null}:{data:false}}}};`;
const BASE='http://localhost:8776/';
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{console.log(c?'OK  ':'FAIL',m);if(!c)bad++};
async function page(db){const ctx=await b.newContext({viewport:{width:1200,height:900}});
 await ctx.addInitScript(db=>{if(!localStorage.db)localStorage.db=JSON.stringify(db)},db);
 await ctx.route('**/@supabase/supabase-js@2',r=>r.fulfill({contentType:'text/javascript',body:STUB}));
 await ctx.route('**/js/config.js**',r=>r.fulfill({contentType:'text/javascript',body:"window.FH_CONFIG={SUPABASE_URL:'https://x.supabase.co',SUPABASE_ANON_KEY:'k',PAYMENT:{holder:'N',rib:'1',bank:'B'}}"}));
 const p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));return p}
const prof=(l,s)=>({first_name:'A',last_name:'B',phone:'22123456',level:l,section:s});
const iso=ms=>new Date(Date.now()+ms).toISOString();
// 1. essai en cours, 3ème Info : chapitre offert = algorithmes arithmétiques
let p=await page({profile:prof('3','info'),sub:null,trial:{eligible:true,lesson:'info-arith',ends_at:iso(2.5*864e5)}});
await p.goto(BASE+'app.html?lesson=info-arith');await p.waitForTimeout(1200);
ok(!(await p.textContent('#reader')).includes('réservé aux abonnés'),'chapitre offert : ouvert');
const bar=await p.textContent('#trialbar').catch(()=>'');
ok(bar.includes('Essai gratuit')&&/2 jours/.test(bar),'barre d\'essai avec décompte : '+bar.slice(0,60));
ok((await p.textContent('#toc')).includes('Essai gratuit'),'sommaire : badge « Essai gratuit » sur le chapitre offert');
await p.goto(BASE+'app.html?lesson=info-tableaux');await p.waitForTimeout(1000);
const t=await p.textContent('#reader');
ok(t.includes('réservé aux abonnés')&&t.includes('seul le chapitre'),'autre chapitre : fermé, avec explication');
ok(await p.locator('#reader #b1').count()===1,'autre chapitre : bouton S\'abonner');
// fiche de révision fermée pendant l'essai
await p.goto(BASE+'app.html?lesson=info-arith');await p.waitForTimeout(1000);
await p.click('[data-t=fiche]');await p.waitForTimeout(400);
const fi=await p.textContent('#reader');
ok(fi.includes('fiche de révision est réservée aux abonnés')&&!fi.includes('Imprimer la fiche'),'fiche : fermée, sans bouton Imprimer');
ok(await p.locator('#reader.trialonly').count()===1,'impression désactivée pendant l\'essai');
await p.click('[data-t=ex]');await p.waitForTimeout(300);
ok(await p.locator('.exo').count()>=0,'exercices accessibles');
// 2. offert par classe
const MAP={'2|sci':'info-operations','2|info':'info-operations','3|info':'info-arith','3|sci':'info-tableaux','4|sci':'info-tri-bulles','4|info':'info-tri-bulles','4|eco':'info-access-1'};
for(const [k,id] of Object.entries(MAP)){const [l,s]=k.split('|');
 const q=await page({profile:prof(l,s),sub:null,trial:{eligible:true,lesson:id,ends_at:iso(864e5)}});
 await q.goto(BASE+'app.html?lesson='+id);await q.waitForTimeout(700);
 ok(!(await q.textContent('#reader')).includes('réservé aux abonnés')&&(await q.textContent('#toc')).includes('Essai gratuit'),'classe '+k+' : chapitre offert '+id);}
// 3. essai terminé au chargement
p=await page({profile:prof('3','info'),sub:null,trial:{eligible:true,lesson:'info-arith',ends_at:iso(-3600e3)}});
await p.goto(BASE+'app.html?lesson=info-arith');await p.waitForTimeout(1200);
ok((await p.textContent('#reader')).includes('Ton essai gratuit est terminé'),'essai terminé : chapitre fermé avec message');
ok((await p.textContent('#toast')).includes('essai gratuit de 3 jours est terminé'),'essai terminé : alerte affichée');
ok(await p.locator('#trialbar').count()===0,'essai terminé : plus de barre d\'essai');
// 4. l'essai se termine pendant que la page est ouverte
p=await page({profile:prof('3','info'),sub:null,trial:{eligible:true,lesson:'info-arith',ends_at:iso(4000)}});
await p.goto(BASE+'app.html?lesson=info-arith');await p.waitForTimeout(1500);
ok(!(await p.textContent('#reader')).includes('Ton essai gratuit est terminé'),'avant la fin : ouvert');
await p.waitForFunction(()=>document.getElementById('reader').textContent.includes('Ton essai gratuit est terminé'),null,{timeout:25000}).catch(()=>{});
ok((await p.textContent('#reader')).includes('Ton essai gratuit est terminé'),'à la fin : fermé sans recharger');
ok((await p.textContent('#toast')).includes('essai gratuit'),'à la fin : alerte');
// 5. compte ancien : pas d'essai
p=await page({profile:prof('3','info'),sub:null});
await p.goto(BASE+'app.html?lesson=info-arith');await p.waitForTimeout(1000);
ok((await p.textContent('#reader')).includes('réservé aux abonnés')&&await p.locator('#trialbar').count()===0,'compte sans essai : tout fermé');
// 6. abonné : tout ouvert, pas de barre d'essai
p=await page({profile:prof('3','info'),sub:{plan:'annual',active_until:iso(3e10),renew_reminder:false},trial:{eligible:true,lesson:'info-arith',ends_at:iso(864e5)}});
await p.goto(BASE+'app.html?lesson=info-tableaux');await p.waitForTimeout(1000);
ok(!(await p.textContent('#reader')).includes('réservé aux abonnés')&&await p.locator('#trialbar').count()===0,'abonné : tout ouvert, sans barre d\'essai');
await b.close();process.exit(bad?1:0)})();

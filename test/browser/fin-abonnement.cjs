// Fin d'abonnement : les cours se ferment (même si la classe est connue), y compris pendant que la page est ouverte.
const {chromium}=require('playwright');
const STUB=`window.supabase={createClient:()=>{const g=()=>JSON.parse(localStorage.db||'{}');
const q=t=>{const o={select:()=>o,eq:()=>o,order:()=>o,limit:()=>o,maybeSingle:async()=>{const d=g();return{data:t==='profiles'?d.profile:t==='subscriptions'?d.sub:t==='lessons'?{content:{blocks:[]}}:null}},then:r=>r({data:[],error:null})};return o};
return{auth:{getSession:async()=>({data:{session:{user:{id:'u1',email:'a@b.tn'},access_token:'t'}}}),onAuthStateChange:()=>{},signOut:async()=>{}},from:q,storage:{from:()=>({})},rpc:async()=>({data:false})}}};`;
const BASE='http://localhost:8776/';
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{console.log(c?'OK  ':'FAIL',m);if(!c)bad++};
async function page(sub){const ctx=await b.newContext({viewport:{width:1200,height:900}});
 await ctx.addInitScript(([sub])=>{if(!localStorage.db)localStorage.db=JSON.stringify({profile:{first_name:'A',last_name:'B',phone:'22123456',level:'3',section:'info'},sub})},[sub]);
 await ctx.route('**/@supabase/supabase-js@2',r=>r.fulfill({contentType:'text/javascript',body:STUB}));
 await ctx.route('**/js/config.js**',r=>r.fulfill({contentType:'text/javascript',body:"window.FH_CONFIG={SUPABASE_URL:'https://x.supabase.co',SUPABASE_ANON_KEY:'k',PAYMENT:{holder:'N',rib:'1',bank:'B'}}"}));
 const p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));return p}
// 1. abonnement déjà terminé au chargement, classe connue
let p=await page({plan:'monthly',active_until:new Date(Date.now()-864e5).toISOString(),renew_reminder:false});
await p.goto(BASE+'app.html?lesson=info-pour');await p.waitForTimeout(1200);
ok((await p.textContent('#reader')).includes('Ton abonnement est terminé'),'abonnement fini : cours fermés avec message clair');
ok(await p.locator('#myclass').isVisible(),'la classe reste enregistrée');
ok(await p.locator('#reader #b1').count()===1,'bouton pour se réabonner');
// 2. l'abonnement se termine pendant que la page est ouverte
p=await page({plan:'monthly',active_until:new Date(Date.now()+4000).toISOString(),renew_reminder:false});
await p.goto(BASE+'app.html?lesson=info-pour');await p.waitForTimeout(1500);
ok(!(await p.textContent('#reader')).includes('Ton abonnement est terminé'),'avant la fin : cours ouverts');
await p.waitForFunction(()=>document.getElementById('reader').textContent.includes('Ton abonnement est terminé'),null,{timeout:25000}).catch(()=>{});
ok((await p.textContent('#reader')).includes('Ton abonnement est terminé'),'à la fin : cours fermés sans recharger');
ok((await p.textContent('#acct'))==='Mon compte','bouton « abonné » retiré');
// 3. nouveau paiement mensuel validé : les cours se rouvrent tout seuls
await p.evaluate(()=>{const d=JSON.parse(localStorage.db);d.sub={plan:'monthly',active_until:new Date(Date.now()+2e9).toISOString(),renew_reminder:true};localStorage.db=JSON.stringify(d)});
await p.waitForFunction(()=>!document.getElementById('reader').textContent.includes('Ton abonnement est terminé'),null,{timeout:20000}).catch(()=>{});
ok(!(await p.textContent('#reader')).includes('Ton abonnement est terminé'),'après un nouvel abonnement validé : cours rouverts');
await b.close();process.exit(bad?1:0)})();

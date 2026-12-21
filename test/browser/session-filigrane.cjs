// Session unique, filigrane et référence de virement (faux Supabase, état « serveur » partagé entre deux appareils).
const {chromium}=require('playwright');
const STUB=`window.supabase={createClient:()=>{const g=()=>JSON.parse(localStorage.db||'{}'),has=()=>localStorage.logged==='1';
const q=t=>{const o={select:()=>o,eq:()=>o,order:()=>o,limit:()=>o,maybeSingle:async()=>{const d=g();return{data:has()?(t==='profiles'?d.profile:t==='subscriptions'?d.sub:null):null}},then:r=>r({data:[],error:null})};return o};
return{auth:{getSession:async()=>({data:{session:has()?{user:{id:'u1',email:'aya@test.tn'},access_token:'t'}:null}}),onAuthStateChange:()=>{},
signOut:async(o)=>{window.__signout=o;localStorage.logged='0'}},from:q,storage:{from:()=>({})},
rpc:async(fn,a)=>{if(fn==='is_admin')return{data:false};return{data:await window.srv(fn,a),error:null}}}}};`;
const DB={profile:{first_name:'Aya',last_name:'Trabelsi',phone:'22123456',level:'3',section:'info'},sub:{plan:'annual',active_until:new Date(Date.now()+3e10).toISOString(),renew_reminder:false}};
const BASE='http://localhost:8776/';
let tok=null;const srv=(fn,a)=>{if(fn==='claim_session'){tok=a.p_token;return null}if(fn==='session_status')return tok===null?'none':(tok===a.p_token?'ok':'other');if(fn==='my_payment_ref')return 'FH-3A9C1';return null};
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{console.log(c?'OK  ':'FAIL',m);if(!c)bad++};
async function device(){const ctx=await b.newContext();await ctx.exposeFunction('srv',srv);
 await ctx.addInitScript(db=>{if(!localStorage.db){localStorage.db=JSON.stringify(db);localStorage.logged='1'}},DB);
 await ctx.route('**/@supabase/supabase-js@2',r=>r.fulfill({contentType:'text/javascript',body:STUB}));
 await ctx.route('**/js/config.js**',r=>r.fulfill({contentType:'text/javascript',body:"window.FH_CONFIG={SUPABASE_URL:'https://x.supabase.co',SUPABASE_ANON_KEY:'k',PAYMENT:{holder:'N',rib:'0330',bank:'B',d17:'26155654'}}"}));
 const p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));return p}
const A=await device();await A.goto(BASE+'app.html?lesson=info-pour');await A.waitForTimeout(1200);
ok(!!(await A.evaluate(()=>localStorage['fh-session-token'])),'appareil A : session enregistrée à la première ouverture');
ok(await A.locator('#reader.wm').count()===1,'appareil A : filigrane actif pour un abonné');
const wm=await A.evaluate(()=>decodeURIComponent(getComputedStyle(document.getElementById('reader')).getPropertyValue('--wm')));
ok(wm.includes('Aya Trabelsi')&&wm.includes('22123456'),'filigrane : nom et téléphone de l\'élève');
// l'élève se connecte sur un autre appareil
const B=await device();await B.goto(BASE+'app.html?lesson=info-pour');await B.waitForTimeout(1200);
ok(await B.locator('#reader.wm').count()===1,'appareil B : connecté et filigrane actif');
await A.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
await A.waitForFunction(()=>localStorage.logged==='0',null,{timeout:8000}).catch(()=>{});
ok(await A.evaluate(()=>localStorage.logged)==='0','appareil A : déconnecté quand B se connecte');
ok((await A.evaluate(()=>window.__signout&&window.__signout.scope))==='local','déconnexion locale seulement (B reste connecté)');
ok(await A.locator('#reader.wm').count()===0,'appareil A : plus de filigrane ni de cours');
ok((await A.textContent('#toast')).includes('autre appareil'),'appareil A : message explicatif');
await B.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await B.waitForTimeout(800);
ok(await B.evaluate(()=>localStorage.logged)==='1','appareil B : reste connecté');
// référence de virement
const C=await device();await C.goto(BASE+'index.html');await C.waitForTimeout(1000);
await C.evaluate(()=>FH.checkout('annual'));await C.waitForTimeout(800);
const bx=await C.textContent('#bankBox');ok(bx.includes('FH-3A9C1'),'fenêtre de paiement : référence FH-3A9C1 affichée');ok(bx.includes('Où écrire la référence')&&bx.includes('guichet')&&bx.includes('26155654')&&bx.includes('D17'),'aide : où écrire la référence');
await b.close();process.exit(bad?1:0)})();

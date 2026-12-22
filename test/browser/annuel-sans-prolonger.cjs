// Un abonné annuel ne voit aucun bouton « Prolonger » ; un abonné mensuel le voit.
const {chromium}=require('playwright');
const STUB=`window.supabase={createClient:()=>{const g=()=>JSON.parse(localStorage.db||'{}');
const q=t=>{const o={select:()=>o,eq:()=>o,order:()=>o,limit:()=>o,maybeSingle:async()=>{const d=g();return{data:t==='profiles'?d.profile:t==='subscriptions'?d.sub:null}},then:r=>r({data:[],error:null})};return o};
return{auth:{getSession:async()=>({data:{session:{user:{id:'u1',email:'a@b.tn'},access_token:'t'}}}),onAuthStateChange:()=>{},signOut:async()=>{}},from:q,storage:{from:()=>({})},rpc:async()=>({data:false})}}};`;
const BASE='http://localhost:8776/';
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{console.log(c?'OK  ':'FAIL',m);if(!c)bad++};
async function open(plan){const ctx=await b.newContext({viewport:{width:1300,height:900}});
 await ctx.addInitScript(plan=>{if(!localStorage.db)localStorage.db=JSON.stringify({profile:{first_name:'A',last_name:'B',phone:'22123456',level:'3',section:'info'},sub:{plan,active_until:new Date(Date.now()+2e10).toISOString(),renew_reminder:plan==='monthly'}})},plan);
 await ctx.route('**/@supabase/supabase-js@2',r=>r.fulfill({contentType:'text/javascript',body:STUB}));
 await ctx.route('**/js/config.js**',r=>r.fulfill({contentType:'text/javascript',body:"window.FH_CONFIG={SUPABASE_URL:'https://x.supabase.co',SUPABASE_ANON_KEY:'k',PAYMENT:{holder:'N',rib:'1',bank:'B'}}"}));
 const p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));await p.goto(BASE+'index.html');await p.waitForTimeout(1200);return p}
let p=await open('annual');
ok(!(await p.locator('.hero .cta .ghost').isVisible()),'annuel : bouton « Prolonger mon abonnement » caché');
ok(!(await p.locator('#tarifs').isVisible()),'annuel : section tarifs cachée');
ok(!(await p.locator('.nav a[href$="#tarifs"]').isVisible()),'annuel : lien Tarifs caché');
await p.click('#acct');await p.waitForTimeout(500);
ok(!(await p.locator('#renew').isVisible()),'annuel : « Prolonger » caché dans Mon compte');
p=await open('monthly');
ok(await p.locator('.hero .cta .ghost').isVisible()&&(await p.textContent('.hero .cta .ghost')).includes('Prolonger'),'mensuel : « Prolonger mon abonnement » visible');
ok(await p.locator('#tarifs').isVisible(),'mensuel : tarifs visibles');
await p.click('#acct');await p.waitForTimeout(500);
ok(await p.locator('#renew').isVisible(),'mensuel : « Prolonger » visible dans Mon compte');
await b.close();process.exit(bad?1:0)})();

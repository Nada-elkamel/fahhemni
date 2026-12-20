// Un élève sans abonnement voit l'accès s'ouvrir tout seul quand l'admin valide son reçu.
const {chromium}=require('playwright');
const STUB=`window.supabase={createClient:()=>{const g=()=>JSON.parse(localStorage.db||'{}');
const q=t=>{const o={select:()=>o,eq:()=>o,order:()=>o,limit:()=>o,maybeSingle:async()=>{const d=g();return{data:t==='profiles'?d.profile:t==='subscriptions'?d.sub:null}},then:r=>r({data:[],error:null})};return o};
return{auth:{getSession:async()=>({data:{session:{user:{id:'u1',email:'a@b.tn'},access_token:'t'}}}),onAuthStateChange:()=>{},signOut:async()=>{}},from:q,storage:{from:()=>({})},rpc:async()=>({data:false})}}};`;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();
await ctx.addInitScript(()=>{if(!localStorage.db)localStorage.db=JSON.stringify({profile:{first_name:'A',last_name:'B',phone:'1',level:'3',section:'info'},sub:null})});
await ctx.route('**/@supabase/supabase-js@2',r=>r.fulfill({contentType:'text/javascript',body:STUB}));
await ctx.route('**/js/config.js**',r=>r.fulfill({contentType:'text/javascript',body:"window.FH_CONFIG={SUPABASE_URL:'https://x.supabase.co',SUPABASE_ANON_KEY:'k',PAYMENT:{holder:'N',rib:'1',bank:'B'}}"}));
const p=await ctx.newPage();await p.goto('http://localhost:8776/index.html');await p.waitForTimeout(800);
const before=await p.textContent('#acct');
// l'admin valide : l'abonnement apparaît en base
await p.evaluate(()=>{const d=JSON.parse(localStorage.db);d.sub={plan:'monthly',active_until:new Date(Date.now()+2e9).toISOString(),renew_reminder:true};localStorage.db=JSON.stringify(d)});
await p.waitForFunction(()=>document.getElementById('acct').textContent.includes('abonné'),null,{timeout:15000});
const ok=!before.includes('abonné');console.log(ok?'OK   accès ouvert automatiquement sans rechargement':'FAIL');
await b.close();process.exit(ok?0:1)})();

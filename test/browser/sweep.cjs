const {chromium}=require('playwright');const fs=require('fs');
const seed=fs.readdirSync('/home/user/fahhemni-repo/supabase').filter(f=>/^seed_part_\d+\.sql$/.test(f)).sort().map(f=>fs.readFileSync('/home/user/fahhemni-repo/supabase/'+f,'utf8')).join('\n');
const LESS={};for(const m of seed.matchAll(/values \('([a-z0-9-]+)', \$fh\$(.*?)\$fh\$::jsonb/gs))LESS[m[1]]=JSON.parse(m[2]);
const cat=fs.readFileSync('/home/user/fahhemni-repo/public/js/catalog.js','utf8');
const TOC=new Function(cat+';return TOC;')();
const STUB=`window.supabase={createClient:()=>{const g=()=>JSON.parse(localStorage['sb-main']||'{}'),P=()=>JSON.parse(localStorage.db||'{}');
const q=t=>{const f={};const o={select:()=>o,eq:(c,v)=>{f[c]=v;return o},order:()=>o,limit:()=>o,maybeSingle:async()=>{const d=P();if(t==='profiles')return{data:d.profile};if(t==='subscriptions')return{data:d.sub};if(t==='lessons')return{data:window.__lessons[f.id]?{content:window.__lessons[f.id]}:null};return{data:null}}};return o};
return{auth:{getSession:async()=>({data:{session:{user:{id:'u1',email:'e@t.tn'},access_token:'t'}}}),onAuthStateChange:()=>{}},from:q,rpc:async()=>({data:false}),storage:{from:()=>({})}}}};`;
const SUB={plan:'annual',active_until:new Date(Date.now()+3e10).toISOString(),renew_reminder:false};
(async()=>{const b=await chromium.launch();let fails=0,pages=0;
const ctx=await b.newContext({viewport:{width:1360,height:900}});
await ctx.addInitScript(l=>{window.__lessons=l},LESS);
await ctx.route('**/@supabase/supabase-js@2',r=>r.fulfill({contentType:'text/javascript',body:STUB}));
await ctx.route('**/js/config.js**',r=>r.fulfill({contentType:'text/javascript',body:"window.FH_CONFIG={SUPABASE_URL:'https://abc.supabase.co',SUPABASE_ANON_KEY:'k'}"}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push('console: '+m.text()));
for(const cls of Object.keys(TOC)){
 const [level,section]=cls.split('|');
 await p.goto('http://localhost:8775/index.html');
 await p.evaluate(([db])=>{localStorage.db=JSON.stringify(db)},[{profile:{first_name:'A',last_name:'B',phone:'22123456',level,section},sub:SUB}]);
 const ids=[...new Set(TOC[cls].map(e=>e.id))];
 for(const id of ids){
  await p.goto('http://localhost:8775/app.html?lesson='+id);await p.waitForSelector('#reader .tabs',{timeout:8000}).catch(()=>{});
  const tabs=await p.$$eval('#reader [role=tab]',e=>e.map(x=>x.dataset.t));
  const miss=['cours','ex','fiche'].filter(t=>!tabs.includes(t));
  if(miss.length||!(await p.textContent('#reader h1'))){console.log('FAIL',cls,id,'onglets manquants',miss);fails++}
  for(const t of tabs){await p.click(`#reader [data-t=${t}]`);await p.waitForTimeout(60);
   const len=(await p.textContent('#reader')).length;pages++;
   if(len<200){console.log('FAIL',cls,id,t,'contenu vide');fails++}
   if(t==='sim'){await p.click('#sp');await p.waitForTimeout(1700);await p.click('#s2');}
  }
  const exo=await p.locator('#reader [data-t=ex]').count();
  if(exo){await p.click('#reader [data-t=ex]');const n=await p.locator('.exo').count();if(n!==4){console.log('FAIL',cls,id,'séries:',n);fails++}}
 }
}
const uniq=[...new Set(errs)];if(uniq.length){console.log('ERREURS JS:',uniq.slice(0,5));fails+=uniq.length}
console.log(pages+' onglets ouverts ;',fails?fails+' problème(s)':'aucun problème');
await b.close()})();

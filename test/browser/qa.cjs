const {chromium}=require('playwright');const fs=require('fs');
const seed=fs.readdirSync('/home/user/fahhemni-repo/supabase').filter(f=>/^seed_part_\d+\.sql$/.test(f)).sort().map(f=>fs.readFileSync('/home/user/fahhemni-repo/supabase/'+f,'utf8')).join('\n');
const arith=JSON.parse(seed.match(/values \('info-arith', \$fh\$(.*?)\$fh\$::jsonb/s)[1]);
const STUB=`window.__log=[];window.supabase={createClient:(u,k,o)=>{const key=(o&&o.auth&&o.auth.storageKey)||'sb-main';
const g=()=>JSON.parse(localStorage[key]||'{}'),s=v=>localStorage[key]=JSON.stringify(v);const P=()=>JSON.parse(localStorage.db||'{}');
const q=(t)=>{const f={};const o={select:()=>o,eq:(c,v)=>{f[c]=v;return o},in:()=>o,order:()=>o,limit:()=>o,
maybeSingle:async()=>{const d=P();if(!g().user)return{data:null};if(t==='profiles')return{data:d.profile||null};if(t==='subscriptions')return{data:d.sub||null};if(t==='lessons')return{data:{content:window.__lesson}};return{data:null}},
then:r=>{const d=P();let x=[];if(t==='payments')x=(d.pay||[]).filter(p=>!f.status||p.status===f.status);if(t==='profiles')x=d.profiles||[];if(t==='subscriptions')x=d.subs||[];r({data:x,error:null,count:x.length})}};return o};
return{auth:{getSession:async()=>({data:{session:g().user?{user:{id:g().id||'u1',email:g().user},access_token:'t'}:null}}),
signInWithPassword:async({email,password})=>password==='motdepasse1'?(s({user:email,id:'u1'}),{data:{},error:null}):{error:{message:'Invalid login credentials'}},
signOut:async()=>{s({})},onAuthStateChange:()=>{}},from:q,storage:{from:()=>({createSignedUrl:async p=>({data:{signedUrl:'https://f/'+p}})})},
rpc:async(fn,a)=>{window.__log.push([fn,a]);if(fn==='is_admin')return{data:g().user==='admin@test.tn'};return{error:null}}}}};`;
const SUB={plan:'annual',active_until:new Date(Date.now()+3e10).toISOString(),renew_reminder:false};
const mk=(profile,sub)=>({profile,sub});
(async()=>{const b=await chromium.launch();
const R=[];const ok=(c,m)=>{R.push(c);console.log(c?'OK  ':'FAIL',m)};
async function ctxWith(db,session){const ctx=await b.newContext({viewport:{width:1360,height:900}});
 await ctx.addInitScript(([db,l,session])=>{window.__lesson=l;if(!localStorage.db){localStorage.db=JSON.stringify(db);if(session)localStorage['sb-main']=JSON.stringify(session)}},[db,arith,session]);
 await ctx.route('**/@supabase/supabase-js@2',r=>r.fulfill({contentType:'text/javascript',body:STUB}));
 await ctx.route('**/js/config.js**',r=>r.fulfill({contentType:'text/javascript',body:"window.FH_CONFIG={SUPABASE_URL:'https://abc.supabase.co',SUPABASE_ANON_KEY:'k',PAYMENT:{holder:'N',rib:'0330',bank:'B'}}"}));
 return ctx}
const BASE='http://localhost:8776/';
// 1. pas de titre de chapitre en double
let ctx=await ctxWith(mk(null,null),null);let p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto(BASE+'app.html?lesson=info-operations');await p.waitForTimeout(600);
let chaps=await p.$$eval('#toc .chap',e=>e.map(x=>x.textContent));
ok(new Set(chaps).size===chaps.length,'sommaire : aucun titre de chapitre en double ('+chaps.length+' titres)');
await ctx.close();
// 2/3/4. élève 3ème sciences, lien vers une révision
ctx=await ctxWith(mk({first_name:'El kamel',last_name:'Nada',phone:'26155654',level:'3',section:'sci'},SUB),{user:'sami@test.tn',id:'u1'});p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto(BASE+'app.html?lesson=info-pour');await p.waitForTimeout(800);
ok(await p.locator('#myclass').isVisible(),'élève 3ème Sc : "Ta classe" affiché');
ok(!(await p.locator('#fl').isVisible()),'élève : sélecteurs de classe cachés');
ok((await p.textContent('#myclass')).includes('3ème année · Scientifiques'),'élève : bonne classe');
ok(!(await p.textContent('#toc')).includes('Les matrices'),'élève 3ème Sc : pas les chapitres de 3ème Info');
// déconnexion depuis la page de cours : retour à l'accueil
await p.click('#acct');await p.click('#out');await p.waitForURL(u=>new URL(u).pathname==='/'||new URL(u).pathname==='/index.html',{timeout:8000}).catch(()=>{});
ok(['/','/index.html'].includes(new URL(p.url()).pathname),'déconnexion depuis un cours : retour à la page d\'accueil');
ok((await p.textContent('#acct'))==='Connexion','après déconnexion : bouton Connexion');
ok(await p.locator('#years article').count()===3,'après déconnexion : accueil de visiteur (trois cartes)');
// visiteur sur la page de cours : toutes les classes accessibles
await p.goto(BASE+'app.html?lesson=info-pour');await p.waitForTimeout(700);
ok(!(await p.locator('#myclass').isVisible())&&await p.locator('#fl').isVisible(),'visiteur : sélecteurs de classe visibles');
await p.selectOption('#fl','4');await p.waitForTimeout(300);
ok((await p.textContent('#toc')).includes('Le tri à bulles'),'visiteur : peut parcourir les autres classes');
// reconnexion sans recharger
await p.click('#acct');await p.fill('#em','sami@test.tn');await p.fill('#pw','motdepasse1');await p.click('#authGo');await p.waitForTimeout(900);
ok(await p.locator('#myclass').isVisible(),'après reconnexion : classe de l\'élève appliquée sans recharger');
ok(!(await p.textContent('#toc')).includes('Le tri à bulles'),'après reconnexion : sommaire limité à sa classe');
await ctx.close();
// 5. accueil connecté / déconnecté
ctx=await ctxWith(mk({first_name:'A',last_name:'B',phone:'22123456',level:'4',section:'eco'},SUB),{user:'eco@test.tn',id:'u1'});p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto(BASE+'index.html');await p.waitForTimeout(700);
ok(await p.locator('#years article').count()===1,'accueil connecté : une carte');
await p.click('#acct');await p.click('#out');await p.waitForTimeout(900);
ok(await p.locator('#years article').count()===3,'accueil après déconnexion : trois cartes');
ok((await p.textContent('#programmes h2')).includes('Le programme de chaque année'),'accueil après déconnexion : titre d\'origine');
await p.click('#acct');await p.fill('#em','eco@test.tn');await p.fill('#pw','motdepasse1');await p.click('#authGo');await p.waitForTimeout(900);
ok(await p.locator('#years article').count()===1,'accueil après reconnexion : une carte');
await ctx.close();
// 6. injection de code dans les champs saisis par l'élève
const XSS='<img src=x onerror="window.__x=1">';
ctx=await ctxWith({profile:{first_name:XSS,last_name:XSS,phone:'22123456',level:'3',section:'info'},sub:SUB,
 pay:[{id:'p1',user_id:'u2',email:XSS+'@a.tn',plan:'annual',amount_millimes:130000,status:'pending',receipt_path:'u2/1.png',created_at:new Date().toISOString(),admin_note:XSS}],
 profiles:[{user_id:'u2',first_name:XSS,last_name:XSS,phone:XSS,email:XSS,level:'4',section:'eco',created_at:new Date().toISOString()}],subs:[]},{user:'admin@test.tn',id:'adm'});
p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto(BASE+'index.html');await p.waitForTimeout(500);await p.click('#acct');await p.waitForTimeout(300);
ok(await p.evaluate(()=>window.__x===undefined),'XSS : nom affiché dans « Mon compte » sans exécution');
await p.goto(BASE+'admin.html');await p.evaluate(()=>{localStorage['fahhemni-admin-auth']=JSON.stringify({user:'admin@test.tn',id:'adm'})});await p.reload();await p.waitForTimeout(800);
ok(await p.locator('tbody tr').count()===1,'admin : ligne affichée');
ok(await p.evaluate(()=>window.__x===undefined&&!document.querySelector('tbody img')),'XSS : tableau admin sans exécution');
await p.click('[data-t=students]');await p.waitForTimeout(500);
ok(await p.evaluate(()=>window.__x===undefined&&!document.querySelector('tbody img')),'XSS : liste des élèves sans exécution');
await ctx.close();
// déconnexion de l'administrateur : retour à l'accueil
ctx=await ctxWith({profile:null,sub:null,pay:[],profiles:[],subs:[]},null);p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto(BASE+'admin.html');await p.evaluate(()=>{localStorage['fahhemni-admin-auth']=JSON.stringify({user:'admin@test.tn',id:'adm'})});await p.reload();await p.waitForTimeout(700);
await p.click('#out');await p.waitForURL(u=>['/','/index.html'].includes(new URL(u).pathname),{timeout:8000}).catch(()=>{});
ok(['/','/index.html'].includes(new URL(p.url()).pathname),'administrateur : déconnexion = retour à l\'accueil');
await ctx.close();
console.log(R.every(Boolean)?'TOUT PASSE':'DES ÉCHECS ('+R.filter(x=>!x).length+')');
await b.close()})();

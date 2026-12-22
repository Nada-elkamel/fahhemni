const {chromium}=require('playwright');
const STUB=`window.__log=[];window.supabase={createClient:(u,k,o)=>{const key=(o&&o.auth&&o.auth.storageKey)||'sb-main';window.__keys=(window.__keys||[]);window.__keys.push(key);
const g=()=>JSON.parse(localStorage[key]||'{}'),s=v=>localStorage[key]=JSON.stringify(v);const P=()=>JSON.parse(localStorage.db||'{}');
const q=(t)=>{const f={};const o={select:()=>o,eq:(c,v)=>{f[c]=v;return o},in:()=>o,gte:()=>o,lt:()=>o,order:()=>o,limit:()=>o,
maybeSingle:async()=>{const d=P();if(t==='profiles')return{data:d.profile||null};if(t==='subscriptions')return{data:d.sub||null};if(t==='lessons')return{data:{content:window.__lesson}};return{data:null}},
then:r=>{const d=P();let x=[];if(t==='payments')x=(d.pay||[]).filter(p=>!f.status||p.status===f.status);if(t==='profiles')x=d.profiles||[];if(t==='subscriptions')x=d.subs||[];r({data:x,error:null,count:(d.pay||[]).filter(p=>p.status==='pending').length})}};return o};
return{auth:{getSession:async()=>({data:{session:g().user?{user:{id:g().id||'u1',email:g().user},access_token:'t'}:null}}),signInWithPassword:async({email,password})=>password==='adminpass'?(s({user:email,id:'adm'}),{data:{},error:null}):{error:{message:'Invalid login credentials'}},signOut:async()=>{s({})},onAuthStateChange:()=>{}},
from:q,storage:{from:()=>({createSignedUrl:async p=>({data:{signedUrl:'https://f.test/'+p}}),upload:async()=>({error:null})})},
rpc:async(fn,a)=>{window.__log.push([fn,a]);if(fn==='is_admin')return{data:g().user==='elkamelnada8@gmail.com'};return{error:null}}}}};`;
const DB={profile:{first_name:'Sami',last_name:'Ben Ali',phone:'22123456',level:'3',section:'info'},sub:null,
pay:[{id:'p1',user_id:'u2',email:'aya@test.tn',plan:'annual',amount_millimes:130000,status:'pending',receipt_path:'u2/1.png',created_at:new Date().toISOString()},{id:'p2',user_id:'u3',email:'sami@test.tn',plan:'monthly',amount_millimes:30000,status:'pending',receipt_path:'u3/1.png',created_at:new Date().toISOString()},{id:'p3',user_id:'u2',email:'aya@test.tn',plan:'monthly',amount_millimes:30000,status:'paid',receipt_path:'u2/0.png',created_at:new Date().toISOString()}],
profiles:[{user_id:'u2',first_name:'Aya',last_name:'Trabelsi',phone:'55111222',email:'aya@test.tn',level:'4',section:'eco',created_at:new Date().toISOString()},{user_id:'u3',first_name:'Sami',last_name:'Gharbi',phone:'98765432',email:'sami@test.tn',level:'2',section:'sci',created_at:new Date().toISOString()},{user_id:'u9',first_name:null,last_name:null,phone:null,email:'ancien@test.tn',level:null,section:null,created_at:new Date().toISOString()}],
subs:[{user_id:'u2',plan:'annual',active_until:new Date(Date.now()+3e10).toISOString()}]};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1360,height:900}});
await ctx.addInitScript(([db])=>{localStorage.db=JSON.stringify(db)},[DB]);
await ctx.route('**/@supabase/supabase-js@2',r=>r.fulfill({contentType:'text/javascript',body:STUB}));
await ctx.route('**/js/config.js',r=>r.fulfill({contentType:'text/javascript',body:"window.FH_CONFIG={SUPABASE_URL:'https://abc.supabase.co',SUPABASE_ANON_KEY:'k',PAYMENT:{holder:'N',rib:'1',bank:'B'}}"}));
await ctx.route('**/jszip*',r=>r.fulfill({contentType:'text/javascript',body:require('fs').readFileSync(process.env.JSZIP_JS||'node_modules/jszip/dist/jszip.min.js','utf8')}));
await ctx.route('https://f.test/**',r=>r.fulfill({contentType:'image/png',body:'FAKEPNG'}));
const ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
const p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));
// élève connecté 3ème info
await p.goto('http://localhost:8769/index.html');await p.evaluate(()=>localStorage['sb-main']=JSON.stringify({user:'sami@test.tn',id:'u1'}));await p.reload();await p.waitForTimeout(600);
ok(await p.locator('#years article').count()===1,'accueil : une seule carte pour un élève connecté');
ok((await p.textContent('#programmes h2')).includes('3ème année · Informatique'),'titre : sa classe');
await p.goto('http://localhost:8769/app.html?lesson=info-tri-insertion');await p.waitForTimeout(1500);
ok((await p.textContent('#myclass')).includes('3ème année · Informatique'),'app : classe verrouillée');
ok(!(await p.textContent('#toc')).includes('Le tri par insertion'),'app : un chapitre d\'une autre classe n\'est pas listé');
ok((await p.textContent('#reader h1')).length>0&&!(await p.textContent('#reader h1')).includes('insertion'),'app : lien vers une autre classe ramené à sa classe');
// même navigateur : session admin séparée
const a=await ctx.newPage();a.on('pageerror',e=>console.log('PAGEERR',e.message));
await a.goto('http://localhost:8769/admin.html');await a.waitForTimeout(500);
ok(await a.locator('#login').isVisible(),'admin : formulaire de connexion propre (l\'élève reste connecté)');
await a.fill('#ae','elkamelnada8@gmail.com');await a.fill('#ap','mauvais');await a.click('#login .btn');await a.waitForTimeout(300);
ok((await a.textContent('#aerr')).includes('incorrect'),'admin : mauvais mot de passe refusé');
await a.fill('#ap','adminpass');await a.click('#login .btn');await a.waitForTimeout(800);
ok(await a.locator('tbody tr').count()===2,'admin : 2 reçus en attente de 2 élèves différents');
const txt=await a.textContent('tbody');
ok(txt.includes('Aya')&&txt.includes('Trabelsi')&&txt.includes('55111222')&&txt.includes('aya@test.tn')&&txt.includes('Bac · Économie et gestion'),'admin : prénom, nom, téléphone, e-mail et classe affichés');
await a.fill('#q','gharbi');ok(await a.locator('tbody tr:visible').count()===1,'admin : recherche par nom');
await a.fill('#q','');
await a.click('[data-t=students]');await a.waitForTimeout(500);
ok(await a.locator('tbody tr').count()===3,'admin : liste de tous les élèves');
await a.selectOption('[data-cls=u3]','3|sci');await a.waitForTimeout(200);
ok((await a.evaluate(()=>window.__log)).some(l=>l[0]==='admin_set_class'&&l[1].p_user==='u3'&&l[1].p_level==='3'),'admin : changement de classe');
// archivage des reçus d'un mois
await a.click('[data-t=history]');await a.waitForTimeout(400);
ok(await a.locator('#archive').isVisible(),'archivage : bloc visible dans l\'historique');
const [dl]=await Promise.all([a.waitForEvent('download',{timeout:15000}),a.click('#azip')]);
const zipPath=await dl.path();const JSZip=require(process.env.JSZIP_LIB||'jszip');
const z=await JSZip.loadAsync(require('fs').readFileSync(zipPath));const names=Object.keys(z.files);
ok(/^recus-fahhemni-\d{4}-\d{2}\.zip$/.test(dl.suggestedFilename()),'archivage : fichier ZIP nommé par mois');
ok(names.filter(n=>/\.png$/.test(n)).length>=2,'archivage : les reçus sont dans le ZIP ('+names.length+' fichiers)');
const csv=await z.file(names.find(n=>n.endsWith('.csv'))).async('string');
ok(csv.includes('Trabelsi')&&csv.includes('55111222')&&csv.includes('Référence'),'archivage : tableau récapitulatif avec nom, téléphone, référence');
await a.screenshot({path:'adm2.png'});
const me=await p.evaluate(()=>localStorage['sb-main']);ok(me.includes('sami@test.tn'),'la session élève est intacte');
await b.close()})();

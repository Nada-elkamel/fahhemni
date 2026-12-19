// Simulateur « pas à pas à la main » : exécute un algorithme du programme et affiche chaque étape, avec le commentaire en darija.
const nums=(t,max=8,lim=1000)=>t.split(/[\s,;]+/).filter(Boolean).map(Number).filter(x=>Number.isInteger(x)&&Math.abs(x)<lim).slice(0,max);
const SIMS={};
const range=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,k)=>a+k);

SIMS['info-tri-bulles']={title:'Le tri à bulles en action',inputs:[{id:'T',label:'T =',def:'5 9 8 2 1',parse:t=>nums(t)}],
code:['Répéter','   echange ← faux','   Pour i de 1 à n-1 faire','      Si T[i] > T[i+1] alors','         aux ← T[i]','         T[i] ← T[i+1]','         T[i+1] ← aux','         echange ← vrai','      Fin Si','   Fin Pour','Jusqu\'à (echange = faux)'],
gen:([A])=>{const T=A.slice(),n=T.length,fr=[];let cmp=0,swp=0,p=0,ech;
 const S=(line,o)=>fr.push(Object.assign({a:T.slice(),line,stats:{'Comparaisons':cmp,'Permutations':swp}},o));
 const dn=k=>range(n-k,n-1).filter(x=>x>=0);
 S(0,{vars:{n},ar:'نبداو: نقارنو كل جوج جيران، ونبدّلو كان مرتبين غالط.',fr:'On répète des passes jusqu\'à ce qu\'il n\'y ait plus d\'échange.'});
 do{p++;ech=false;
  S(1,{vars:{n,echange:'faux'},done:dn(p-1),ar:`دورة نمرة ${p}: نحطو echange = faux.`,fr:`Passe ${p}`});
  for(let i=0;i<n-1;i++){
   cmp++;const mk={hi:{[i]:'cmp',[i+1]:'cmp'},lab:{[i]:'i',[i+1]:'i+1'},done:dn(p-1)};
   const sw=T[i]>T[i+1];
   S(3,{...mk,vars:{n,i:i+1,echange:ech?'vrai':'faux'},fr:`T[${i+1}] = ${T[i]} > T[${i+2}] = ${T[i+1]} ? ${sw?'Oui':'Non'}`,ar:sw?`${T[i]} أكبر من ${T[i+1]}: لازم نبدّلو.`:`${T[i]} ≤ ${T[i+1]}: ما نبدّلو شي.`});
   if(sw){const aux=T[i];
    S(4,{...mk,vars:{n,i:i+1,aux,echange:'faux'},ar:`نحفظو ${aux} في aux باش ما نخسروهاش.`,fr:'aux ← T[i]'});
    T[i]=T[i+1];S(5,{...mk,vars:{n,i:i+1,aux,echange:'faux'},ar:`نحطو ${T[i]} في الكاسة اللي قبل.`,fr:'T[i] ← T[i+1]'});
    T[i+1]=aux;swp++;ech=true;S(6,{...mk,vars:{n,i:i+1,aux,echange:'faux'},ar:`ونحطو aux في الكاسة الأخرى. تبادلو بلاصتهم.`,fr:'T[i+1] ← aux'});
    S(7,{...mk,vars:{n,i:i+1,aux,echange:'vrai'},ar:'نسجّلو أنو صار تبديل: echange = vrai.',fr:'echange ← vrai'});}
  }
  S(10,{done:dn(p),vars:{n,echange:ech?'vrai':'faux'},ar:ech?`صار تبديل، يعني نعاودو دورة. الأكبر وصل لآخر التابلو.`:'ما صارش حتى تبديل: التابلو مرتب!',fr:ech?'echange = vrai : on recommence':'echange = faux : fin'});
 }while(ech);
 S(10,{done:range(0,n-1),vars:{n,echange:'faux'},ar:'التابلو مرتب. صافي!',fr:'Tableau trié'});return fr}};

SIMS['info-tri-selection']={title:'Le tri par sélection en action',inputs:[{id:'T',label:'T =',def:'4 3 1 2 5',parse:t=>nums(t)}],
code:['Pour i de 1 à n-1 faire','   pmin ← i','   Pour j de i+1 à n faire','      Si T[j] < T[pmin] alors','         pmin ← j','      Fin Si','   Fin Pour','   Si pmin ≠ i alors','      échanger T[i] et T[pmin]','   Fin Si','Fin Pour'],
gen:([A])=>{const T=A.slice(),n=T.length,fr=[];let cmp=0,swp=0;
 const S=(line,o)=>fr.push(Object.assign({a:T.slice(),line,stats:{'Comparaisons':cmp,'Permutations':swp}},o));
 S(0,{vars:{n},ar:'في كل دورة نلقاو أصغر قيمة ونحطوها في بلاصتها.',fr:'On cherche le minimum de T[i..n].'});
 for(let i=0;i<n-1;i++){let pm=i;const dn=range(0,i-1);
  S(1,{done:dn,hi:{[i]:'cmp'},lab:{[i]:'i,pmin'},vars:{n,i:i+1,pmin:pm+1},ar:`نفرضو أن أصغر قيمة هي T[${i+1}] = ${T[i]}.`,fr:'pmin ← i'});
  for(let j=i+1;j<n;j++){cmp++;const less=T[j]<T[pm];
   S(3,{done:dn,hi:{[pm]:'min',[j]:'cmp'},lab:{[pm]:'pmin',[j]:'j'},vars:{n,i:i+1,j:j+1,pmin:pm+1},fr:`T[${j+1}] = ${T[j]} < T[pmin] = ${T[pm]} ? ${less?'Oui':'Non'}`,ar:less?`${T[j]} أصغر من ${T[pm]}: هذي أصغر قيمة جديدة.`:`${T[j]} موش أصغر من ${T[pm]}: ما نبدّلو pmin.`});
   if(less){pm=j;S(4,{done:dn,hi:{[pm]:'min'},lab:{[pm]:'pmin'},vars:{n,i:i+1,j:j+1,pmin:pm+1},ar:`pmin ولّى ${pm+1}.`,fr:'pmin ← j'})}}
  if(pm!==i){const m=T[pm];T[pm]=T[i];T[i]=m;swp++;S(8,{done:range(0,i),hi:{[i]:'cmp',[pm]:'cmp'},vars:{n,i:i+1,pmin:pm+1},ar:`نبدّلو T[${i+1}] مع T[${pm+1}]. ${T[i]} وصل لبلاصتو النهائية.`,fr:'échanger T[i] et T[pmin]'})}
  else S(7,{done:range(0,i),vars:{n,i:i+1,pmin:pm+1},ar:`T[${i+1}] هو الأصغر أصلا، ما نبدّلو شي.`,fr:'pmin = i : rien à échanger'});}
 S(10,{done:range(0,n-1),ar:'التابلو مرتب. صافي!',fr:'Tableau trié'});return fr}};

SIMS['info-tri-insertion']={title:'Le tri par insertion en action',inputs:[{id:'T',label:'T =',def:'5 2 4 6 1',parse:t=>nums(t)}],
code:['Pour i de 2 à n faire','   x ← T[i]','   j ← i - 1','   Tant que (j >= 1) ET (T[j] > x) faire','      T[j+1] ← T[j]','      j ← j - 1','   Fin Tant que','   T[j+1] ← x','Fin Pour'],
gen:([A])=>{const T=A.slice(),n=T.length,fr=[];let cmp=0,swp=0;
 const S=(line,o)=>fr.push(Object.assign({a:T.slice(),line,stats:{'Comparaisons':cmp,'Décalages':swp}},o));
 S(0,{vars:{n},done:[0],ar:'الجزء اللي على اليسار مرتب. كل مرة نزيدو عنصر في بلاصتو.',fr:'La partie gauche est déjà triée.'});
 for(let i=1;i<n;i++){const x=T[i];let j=i-1;const dn=range(0,i-1);
  S(1,{done:dn,hi:{[i]:'min'},lab:{[i]:'x'},vars:{n,i:i+1,x},ar:`ناخذو x = ${x} ونفتّشو على بلاصتو.`,fr:'x ← T[i]'});
  while(true){cmp++;const go=j>=0&&T[j]>x;
   S(3,{done:dn,hi:j>=0?{[j]:'cmp'}:{},lab:j>=0?{[j]:'j'}:{},vars:{n,i:i+1,j:j+1,x},fr:j>=0?`T[${j+1}] = ${T[j]} > x = ${x} ? ${go?'Oui':'Non'}`:'j = 0 : on est au début',ar:go?`${T[j]} أكبر من ${x}: نزحزحوه لليمين.`:(j>=0?`${T[j]} ≤ ${x}: لقينا البلاصة.`:'وصلنا لبداية التابلو.')});
   if(!go)break;
   T[j+1]=T[j];swp++;S(4,{done:dn,hi:{[j+1]:'cmp'},vars:{n,i:i+1,j:j+1,x},ar:`نحطو ${T[j]} في الكاسة اللي بعدو.`,fr:'T[j+1] ← T[j]'});j--;}
  T[j+1]=x;S(7,{done:range(0,i),hi:{[j+1]:'min'},vars:{n,i:i+1,j:j+1,x},ar:`نحطو x = ${x} في البلاصة متاعو: T[${j+2}].`,fr:'T[j+1] ← x'});}
 S(8,{done:range(0,n-1),ar:'التابلو مرتب. صافي!',fr:'Tableau trié'});return fr}};

SIMS['info-recherche']={title:'La recherche dichotomique en action',inputs:[{id:'T',label:'T =',def:'3 8 12 17 25 31 40',parse:t=>nums(t).sort((a,b)=>a-b)},{id:'x',label:'x =',def:'25',parse:t=>nums(t,1)}],
code:['d ← 1 ; f ← n ; trouve ← faux','Tant que (d <= f) ET (trouve = faux) faire','   m ← (d + f) div 2','   Si T[m] = x alors','      trouve ← vrai','   Sinon','      Si x < T[m] alors f ← m - 1','      Sinon d ← m + 1','Fin Tant que'],
gen:([A,X])=>{const T=A.slice(),n=T.length,x=X[0],fr=[];let cmp=0,d=0,f=n-1,found=false;
 const S=(line,o)=>fr.push(Object.assign({a:T.slice(),line,stats:{'Comparaisons':cmp}},o));
 const dim=()=>range(0,n-1).filter(k=>k<d||k>f);
 S(0,{lab:{[d]:'d',[f]:'f'},vars:{d:d+1,f:f+1,x},ar:`نقلبو على ${x}. التابلو مرتب، يعني نقسّمو المجال على 2.`,fr:'La dichotomie exige un tableau trié.'});
 while(d<=f&&!found){const m=Math.floor((d+f)/2);cmp++;
  S(2,{dim:dim(),hi:{[m]:'cmp'},lab:{[d]:'d',[f]:'f',[m]:'m'},vars:{d:d+1,f:f+1,m:m+1,x},ar:`نشدّو الوسط: m = (${d+1} + ${f+1}) div 2 = ${m+1}.`,fr:'m ← (d + f) div 2'});
  if(T[m]===x){found=true;S(4,{dim:dim(),hi:{[m]:'min'},lab:{[m]:'m'},vars:{d:d+1,f:f+1,m:m+1,x},ar:`T[${m+1}] = ${x}: لقيناه!`,fr:'trouve ← vrai'})}
  else if(x<T[m]){S(6,{dim:dim(),hi:{[m]:'cmp'},lab:{[m]:'m'},vars:{d:d+1,f:f+1,m:m+1,x},ar:`${x} أصغر من ${T[m]}: نكمّلو في الجيهة اليسرى.`,fr:'f ← m - 1'});f=m-1}
  else{S(7,{dim:dim(),hi:{[m]:'cmp'},lab:{[m]:'m'},vars:{d:d+1,f:f+1,m:m+1,x},ar:`${x} أكبر من ${T[m]}: نكمّلو في الجيهة اليمنى.`,fr:'d ← m + 1'});d=m+1}}
 if(!found)S(8,{dim:range(0,n-1),vars:{d:d+1,f:f+1,x},ar:`d فات f: ${x} موش موجود في التابلو.`,fr:'trouve = faux'});
 return fr}};

SIMS['info-arith']={title:'L\'algorithme d\'Euclide en action',inputs:[{id:'ab',label:'a, b =',def:'48 18',parse:t=>nums(t,2,100000)}],
code:['Tant que (b ≠ 0) faire','   r ← a mod b','   a ← b','   b ← r','Fin Tant que','Retourner a'],
gen:([[a0,b0]])=>{let a=Math.abs(a0||0),b=Math.abs(b0||0);const fr=[];let k=0;
 const S=(line,o)=>fr.push(Object.assign({line,stats:{'Tours':k}},o));
 S(0,{vars:{a,b},ar:`نحسبو PGCD(${a}, ${b}) بطريقة Euclide.`,fr:'PGCD(a, b) = PGCD(b, a mod b)'});
 while(b!==0){const r=a%b;k++;
  S(1,{vars:{a,b,r},ar:`${a} mod ${b} = ${r}. هذا هو الباقي.`,fr:`r ← ${a} mod ${b} = ${r}`});
  const oa=a;a=b;S(2,{vars:{a,b,r},ar:`a ياخذ قيمة b: ${a}.`,fr:'a ← b'});
  b=r;S(3,{vars:{a,b,r},ar:`b ياخذ الباقي: ${b}.`,fr:'b ← r'});}
 S(5,{vars:{a,b},done:true,ar:`b = 0، يعني ننتهيو. PGCD = ${a}.`,fr:`Retourner ${a}`});return fr}};

SIMS['info-recur']={title:'La suite de Fibonacci en action',inputs:[{id:'n',label:'n =',def:'7',parse:t=>nums(t,1).map(x=>Math.min(Math.max(x,1),12))}],
code:['a ← 0','b ← 1','Pour i de 2 à n faire','   c ← a + b','   a ← b','   b ← c','Fin Pour','Écrire(b)'],
gen:([[n]])=>{let a=0,b=1;const fr=[],lst=[1];
 const S=(line,o)=>fr.push(Object.assign({line,list:lst.slice(),listLabel:'F(1), F(2), …'},o));
 S(1,{vars:{a,b,n},ar:'نبداو بـ a = 0 وb = 1. كل حدّ هو مجموع اللي قبلو.',fr:'F(1) = 1'});
 for(let i=2;i<=n;i++){const c=a+b;
  S(3,{vars:{a,b,c,i},ar:`c = ${a} + ${b} = ${c}.`,fr:'c ← a + b'});
  a=b;S(4,{vars:{a,b,c,i},ar:`a ياخذ قيمة b: ${a}.`,fr:'a ← b'});
  b=c;lst.push(b);S(5,{vars:{a,b,c,i},ar:`b ياخذ c: ${b}. هذا هو F(${i}).`,fr:'b ← c'});}
 S(7,{vars:{a,b},ar:`النتيجة: F(${n}) = ${b}.`,fr:`Écrire(${b})`});return fr}};

SIMS['info-bases']={title:'Décimal vers binaire en action',inputs:[{id:'n',label:'n =',def:'25',parse:t=>nums(t,1).map(x=>Math.min(Math.max(x,1),255))}],
code:['ch ← ""','Tant que (n ≠ 0) faire','   ch ← concat(convch(n mod 2), ch)','   n ← n div 2','Fin Tant que','Retourner ch'],
gen:([[n0]])=>{let n=n0,ch='';const fr=[];
 const S=(line,o)=>fr.push(Object.assign({line,list:ch.split('').filter(Boolean),listLabel:'ch'},o));
 S(0,{vars:{n},ar:`نحوّلو ${n} لـ binaire: نقسّمو على 2 ونقراو الباقي من الآخر.`,fr:'Divisions successives par 2'});
 while(n!==0){const r=n%2;
  S(2,{vars:{n,reste:r},ar:`${n} mod 2 = ${r}: نلصقو ${r} في يسار ch.`,fr:'ch ← concat(convch(n mod 2), ch)'});ch=r+ch;
  S(3,{vars:{n,reste:r},ar:`ch ولّات "${ch}".`,fr:`ch = "${ch}"`});
  n=Math.floor(n/2);S(3,{vars:{n},ar:`n div 2 = ${n}.`,fr:'n ← n div 2'});}
 S(5,{vars:{n},ar:`n = 0: خلصنا. ${n0} = ${ch} في binaire.`,fr:`Retourner "${ch}"`});return fr}};

SIMS['info-pour']={title:'La boucle Pour en action',inputs:[{id:'n',label:'n =',def:'5',parse:t=>nums(t,1).map(x=>Math.min(Math.max(x,1),10))}],
code:['s ← 0','Pour i de 1 à n faire','   s ← s + i','Fin Pour','Écrire(s)'],
gen:([[n]])=>{let s=0;const fr=[];const L=range(1,n);
 const S=(line,o)=>fr.push(Object.assign({line,a:L,hi:o.i?{[o.i-1]:'cmp'}:{},lab:o.i?{[o.i-1]:'i'}:{},done:o.i?range(0,o.i-2):[]},o));
 S(0,{vars:{n,s},ar:'نحسبو 1 + 2 + … + n. s هو المجموع.',fr:'s ← 0'});
 for(let i=1;i<=n;i++){S(2,{i,vars:{n,i,s},ar:`s = ${s} + ${i}.`,fr:'s ← s + i'});s+=i;S(2,{i,vars:{n,i,s},ar:`s ولّى ${s}.`,fr:`s = ${s}`});}
 S(4,{done:range(0,n-1),vars:{n,s},ar:`النتيجة: ${s}.`,fr:`Écrire(${s})`});return fr}};

SIMS['info-tableaux']={title:'Somme et maximum d\'un tableau',inputs:[{id:'T',label:'T =',def:'12 7 31 4 19',parse:t=>nums(t)}],
code:['s ← 0','max ← T[1]','Pour i de 1 à n faire','   s ← s + T[i]','   Si T[i] > max alors','      max ← T[i]','   Fin Si','Fin Pour'],
gen:([A])=>{const T=A.slice(),n=T.length,fr=[];let s=0,mx=T[0];
 const S=(line,o)=>fr.push(Object.assign({a:T,line},o));
 S(1,{vars:{s,max:mx},ar:'نبداو بـ s = 0 وmax = أول قيمة.',fr:'s ← 0 ; max ← T[1]'});
 for(let i=0;i<n;i++){const mk={hi:{[i]:'cmp'},lab:{[i]:'i'},done:range(0,i-1)};
  s+=T[i];S(3,{...mk,vars:{i:i+1,s,max:mx},ar:`نزيدو T[${i+1}] = ${T[i]}: s = ${s}.`,fr:'s ← s + T[i]'});
  const g=T[i]>mx;S(4,{...mk,vars:{i:i+1,s,max:mx},ar:g?`${T[i]} أكبر من max = ${mx}.`:`${T[i]} موش أكبر من max = ${mx}.`,fr:`T[i] > max ? ${g?'Oui':'Non'}`});
  if(g){mx=T[i];S(5,{...mk,vars:{i:i+1,s,max:mx},ar:`max ولّى ${mx}.`,fr:'max ← T[i]'})}}
 S(7,{done:range(0,n-1),vars:{s,max:mx},ar:`المجموع = ${s} والأكبر = ${mx}.`,fr:'Fin'});return fr}};

SIMS['info-tant-que']={title:'Somme des chiffres en action',inputs:[{id:'n',label:'n =',def:'4372',parse:t=>nums(t,1,100000).map(x=>Math.max(x,1))}],
code:['s ← 0','Tant que (n ≠ 0) faire','   s ← s + n mod 10','   n ← n div 10','Fin Tant que','Écrire(s)'],
gen:([[n0]])=>{let n=n0,s=0;const fr=[];
 const S=(line,o)=>fr.push(Object.assign({line,list:String(n0).split(''),listLabel:'chiffres de n'},o));
 S(0,{vars:{n,s},ar:`نجمعو أرقام ${n0}.`,fr:'s ← 0'});
 while(n!==0){const d=n%10;
  s+=d;S(2,{vars:{n,s,chiffre:d},ar:`آخر رقم هو ${n} mod 10 = ${d}. نزيدوه في s: ${s}.`,fr:'s ← s + n mod 10'});
  n=Math.floor(n/10);S(3,{vars:{n,s},ar:`نحذفو آخر رقم: n div 10 = ${n}.`,fr:'n ← n div 10'});}
 S(5,{vars:{n,s},ar:`n = 0: ننتهيو. مجموع الأرقام = ${s}.`,fr:`Écrire(${s})`});return fr}};

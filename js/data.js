// Catalogue de démonstration. ATTENTION : le rattachement niveau/section/chapitre
// est à vérifier avec le programme officiel du Ministère de l'Éducation avant mise en ligne.
const LEVELS=[{id:'2',label:'2ème année'},{id:'3',label:'3ème année'},{id:'4',label:'Bac'}];
const SECTIONS=[
 {id:'sci',label:'Scientifiques',levels:['2','3','4']},
 {id:'info',label:'Informatique',levels:['2','3','4']},
 {id:'eco',label:'Économie et gestion',levels:['4']}
];
const S=(level,sections,subject,chapter,title,o={})=>({id:o.id||null,level,sections,subject,chapter,title,soon:!o.id,free:!!o.free,min:o.min||0,blocks:o.blocks||[],fiche:o.fiche||null,video:o.video||null});

const LESSONS_OLD=[
 S('3',['info'],'Informatique','Les tableaux à une dimension','Déclarer, remplir et parcourir un tableau',{id:'info-tableaux',free:true,min:14,video:'tableau',
  blocks:[
   {h:'Définition',html:`<p>Un <b>tableau</b> est une structure de données qui regroupe un nombre fixe d'éléments <b>de même type</b>, rangés dans des cases numérotées. Chaque case est repérée par son <b>indice</b>.</p>`,
    note:{t:'idea',text:'تصوّر صفّ كراسي في القاعة: كل كرسي عندو نمرة وفيه قيمة. الصفّ الكل اسمو T، والنمرة هذي اسمها indice.'}},
   {h:'Déclaration',html:`<p>On déclare le tableau dans le tableau de déclaration des objets (T.D.O).</p><pre>Objet | Type / Nature
T     | Tableau de 10 Entier
i     | Entier</pre><p>Accès à une case : <b>T[i]</b>, avec 1 ≤ i ≤ 10.</p>`,
    note:{t:'warn',text:'انتبه! في الخوارزمية الترقيم يبدا من 1، موش من 0 كيما Python. وكان تكتب T[11] في تابلو من 10 كاسات، تو تطلعلك غلطة.'}},
   {h:'Remplir et afficher',html:`<pre>Pour i de 1 à 10 faire
   Écrire("T[", i, "] = ")
   Lire(T[i])
Fin Pour</pre><p>La même boucle, avec <b>Écrire(T[i])</b>, sert à afficher le contenu.</p>`,
    note:{t:'trick',text:'<span>الحل السريع:</span> كي تحب تقرا ولا تعمّر الكاسات الكل، استعمل Pour، خاطر عدد الكاسات معروف من قبل.'}}],
  fiche:{points:['Un tableau = N éléments du même type','Case repérée par l\'indice : T[i]','Indices de 1 à N dans le programme d\'algorithmique','Parcours complet : boucle Pour de 1 à N'],formula:'T[i], 1 ≤ i ≤ N',pieges:['Indice hors limites (0 ou N+1)','Mélanger des types dans un même tableau','Oublier de remplir avant d\'afficher']}}),
 S('3',['info'],'Informatique','Les structures itératives (Tant que)','Comprendre la boucle Tant que',{id:'info-tant-que',min:13,
  blocks:[
   {h:'Principe',html:`<p>La boucle <b>Tant que</b> répète un traitement <b>tant qu'une condition est vraie</b>. La condition est testée <b>avant</b> chaque tour : si elle est fausse dès le début, le traitement ne s'exécute jamais.</p><pre>Tant que (condition) faire
   traitement
Fin Tant que</pre>`,
    note:{t:'idea',text:'طول ما الشرط صحيح، كمّل. وقبل كل دورة، الكمبيوتر يتأكد من الشرط من جديد.'}},
   {h:'Quand l\'utiliser ?',html:`<p>Quand on <b>ne connaît pas</b> le nombre de tours à l'avance. Si le nombre de tours est connu, on utilise Pour. Exemple : contrôler une saisie.</p><pre>Lire(n)
Tant que (n &lt;= 0) faire
   Écrire("n doit être positif")
   Lire(n)
Fin Tant que</pre>`,
    note:{t:'trick',text:'<span>القاعدة:</span> عدد الدورات معروف؟ Pour. ما تعرفوش؟ Tant que.'}},
   {h:'Le piège de la boucle infinie',html:`<p>Il faut qu'une instruction, dans la boucle, <b>modifie</b> la condition. Exemple : compter les chiffres de n (n &gt; 0).</p><pre>c ← 0
Tant que (n ≠ 0) faire
   n ← n div 10
   c ← c + 1
Fin Tant que</pre>`,
    note:{t:'warn',text:'انتبه! كان نسيت تبدّل n داخل الboucle، الشرط يبقى صحيح للأبد والبرنامج ما يوقفش أبدا.'}}],
  fiche:{points:['Tant que : condition testée avant chaque tour','Nombre de tours inconnu : Tant que, connu : Pour','Une instruction doit faire évoluer la condition','Le traitement peut ne jamais s\'exécuter'],formula:'Tant que (condition) faire … Fin Tant que',pieges:['Boucle infinie : la condition ne change jamais','Oublier d\'initialiser la variable testée','Confondre n div 10 (quotient) et n mod 10 (reste)']}}),
 S('3',['info'],'Informatique','Les sous-programmes','Fonctions et procédures'),
 S('3',['info'],'Informatique','Les sous-programmes','Algorithmes de recherche dans un tableau'),

 S('4',['info'],'Informatique','Tri d\'un tableau à une dimension','Le tri à bulles',{id:'info-tri-bulles',min:18,
  blocks:[
   {h:'Principe',html:`<p>On compare deux éléments voisins et on les <b>échange</b> s'ils sont dans le mauvais ordre. On recommence jusqu'à ce qu'une passe complète ne provoque plus aucun échange.</p>`,
    note:{t:'idea',text:'كيما الفقاقيع في الماء: الكبيرة تطلع للفوق. في كل دورة، أكبر عنصر يوصل لآخر التابلو.'}},
   {h:'Algorithme',html:`<pre>Répéter
   echange ← faux
   Pour i de 1 à n-1 faire
      Si T[i] &gt; T[i+1] alors
         aux ← T[i]
         T[i] ← T[i+1]
         T[i+1] ← aux
         echange ← vrai
      Fin Si
   Fin Pour
Jusqu'à (echange = faux)</pre>`,
    note:{t:'warn',text:'ما تنساش المتغير aux. كان تكتب T[i] ← T[i+1] مباشرة، تخسر القيمة القديمة وتولي عندك نفس الرقم مرتين.'}},
   {h:'Quand s\'arrêter ?',html:`<p>Si une passe ne fait aucun échange, le tableau est trié. Dans le pire des cas, il faut de l'ordre de n² comparaisons.</p>`,
    note:{t:'trick',text:'<span>نصيحة للباك:</span> المتغير echange هو اللي يقلّك وقتاش توقف. بلاه، تعمل دورات زايدة بلا فايدة.'}}],
  fiche:{points:['Compare T[i] et T[i+1] deux à deux','Échange avec une variable auxiliaire','Arrêt quand echange reste faux','Coût : de l\'ordre de n² comparaisons'],formula:'aux ← T[i] ; T[i] ← T[i+1] ; T[i+1] ← aux',pieges:['Perdre une valeur en oubliant aux','Boucler jusqu\'à n au lieu de n-1 (T[n+1] n\'existe pas)','Ne pas réinitialiser echange à chaque passe']}}),
 S('4',['info'],'Informatique','Tri d\'un tableau à une dimension','Le tri par sélection',{id:'info-tri-selection',min:16,
  blocks:[
   {h:'Principe',html:`<p>À chaque tour i, on cherche la <b>position du plus petit élément</b> parmi T[i..n], puis on l'échange avec T[i]. Après le tour i, les i premières cases sont à leur place définitive.</p>`,
    note:{t:'idea',text:'كيما تختار أصغر تلميذ في القسم وتحطو في أول صف، بعد الثاني في الصف الثاني، وهكّا حتى يتّرتبو الكل.'}},
   {h:'Algorithme',html:`<pre>Pour i de 1 à n-1 faire
   pmin ← i
   Pour j de i+1 à n faire
      Si T[j] &lt; T[pmin] alors
         pmin ← j
      Fin Si
   Fin Pour
   Si pmin ≠ i alors
      aux ← T[i]
      T[i] ← T[pmin]
      T[pmin] ← aux
   Fin Si
Fin Pour</pre>`,
    note:{t:'warn',text:'انتبه: تحفظ في pmin الموضع (الindice)، موش القيمة. وتبدّل بعد ما تكمّل البحث، موش وسط البحث.'}},
   {h:'Coût',html:`<p>Environ n²/2 comparaisons dans tous les cas, mais <b>au plus n − 1 échanges</b>.</p>`,
    note:{t:'trick',text:'<span>الفرق مع tri à bulles:</span> هنا تبدّل مرة وحدة في كل دورة، موش برشا مرات.'}}],
  fiche:{points:['Chercher la position du minimum de T[i..n]','Échanger T[i] et T[pmin]','Boucle externe de 1 à n-1','Au plus n-1 échanges'],formula:'pmin ← position du minimum de T[i..n]',pieges:['Stocker la valeur au lieu de la position','Commencer la recherche à j = i au lieu de i+1 (inutile)','Échanger sans variable auxiliaire']}}),
 S('4',['info'],'Informatique','Tri d\'un tableau à une dimension','Le tri par insertion'),
 S('4',['info'],'Informatique','Préparation au Bac pratique','Sujets de bac pratique corrigés'),

 S('2',['sci','info','tech','eco'],'Mathématiques','Équations et inéquations','Équations du second degré',{id:'maths-second-degre',free:true,min:12,
  blocks:[
   {h:'Le discriminant',html:`<p>Pour <b>ax² + bx + c = 0</b> avec a ≠ 0, on calcule <b>Δ = b² − 4ac</b>.</p><ul><li>Δ &gt; 0 : deux solutions x = (−b ± √Δ) / 2a</li><li>Δ = 0 : une solution x = −b / 2a</li><li>Δ &lt; 0 : aucune solution réelle</li></ul>`,
    note:{t:'idea',text:'Δ هو الحاكم: هو اللي يقلّك قداش من حلّ عندك، قبل ما تبدا تحسب الحلول.'}},
   {h:'Exemple',html:`<p>x² − 5x + 6 = 0 : Δ = 25 − 24 = 1, donc x = (5 ± 1) / 2, soit <b>x = 2</b> ou <b>x = 3</b>.</p>`,
    note:{t:'warn',text:'انتبه للإشارة: كي يكون b سالب، −b يولّي موجب. برشا تلاميذ يغلطو هنا.'}},
   {h:'Raccourci',html:`<p>Si <b>a + b + c = 0</b>, alors 1 est solution et l'autre solution est <b>c / a</b>.</p>`,
    note:{t:'trick',text:'<span>اختصار:</span> قبل ما تحسب Δ، جرّب تجمع a + b + c. كان يعطيك 0، خلصت في ثانية.'}}],
  fiche:{points:['Δ = b² − 4ac','Δ > 0 : deux solutions distinctes','Δ = 0 : solution double −b/2a','Δ < 0 : pas de solution réelle','Somme S = −b/a et produit P = c/a'],formula:'x = (−b ± √Δ) / 2a',pieges:['Oublier que a ≠ 0','Mauvais signe devant b','Ne pas simplifier la racine']}}),
 S('2',['sci','info','tech','eco'],'Mathématiques','Fonctions','Variations d\'une fonction',{id:'maths-variations',min:14,
  blocks:[
   {h:'Croissante, décroissante',html:`<p>Soit f définie sur un intervalle I.</p><ul><li>f est <b>croissante</b> sur I si x₁ &lt; x₂ entraîne f(x₁) ≤ f(x₂)</li><li>f est <b>décroissante</b> sur I si x₁ &lt; x₂ entraîne f(x₁) ≥ f(x₂)</li></ul>`,
    note:{t:'idea',text:'croissante يعني كيف تمشي من اليسار لليمين، المنحنى يطلع. décroissante يعني ينزل.'}},
   {h:'Taux d\'accroissement',html:`<p>Pour a ≠ b dans I :</p><div class="formula">T(a,b) = (f(b) − f(a)) / (b − a)</div><p>Si T &gt; 0 pour tous a ≠ b, f est croissante. Si T &lt; 0, elle est décroissante.</p><p>Exemple : f(x) = x² sur [0, +∞[. T(a,b) = a + b &gt; 0, donc f est croissante.</p>`,
    note:{t:'trick',text:'<span>خطوة بخطوة:</span> أحسب T، بسّطو لين تتخلص من (b − a)، وبعد شوف إشارتو.'}},
   {h:'Tableau de variation',html:`<p>On résume le sens de variation avec des flèches : ↗ pour croissante, ↘ pour décroissante. Pour x², on écrit ↘ sur ]−∞, 0] puis ↗ sur [0, +∞[, avec un minimum 0 en x = 0.</p>`,
    note:{t:'warn',text:'انتبه: الدالة تتغيّر على فترة، موش على نقطة. اكتب دايما الفترة اللي تهمّك.'}}],
  fiche:{points:['Croissante : x₁ < x₂ ⇒ f(x₁) ≤ f(x₂)','Décroissante : x₁ < x₂ ⇒ f(x₁) ≥ f(x₂)','Signe du taux d\'accroissement = sens de variation','Résumer dans un tableau de variation'],formula:'T(a,b) = (f(b) − f(a)) / (b − a)',pieges:['Parler de variation sans préciser l\'intervalle','Oublier de simplifier (b − a)','Inverser le sens de l\'inégalité']}}),
 S('2',['sci','info','tech','eco'],'Mathématiques','Trigonométrie','Cercle trigonométrique',{id:'maths-trigo',min:15,
  blocks:[
   {h:'Cosinus et sinus',html:`<p>Sur le cercle de rayon 1, le point M associé à l'angle x a pour coordonnées <b>(cos x, sin x)</b>. Donc, pour tout x :</p><div class="formula">cos² x + sin² x = 1</div>`,
    note:{t:'idea',text:'cos هو الإحداثية الأفقية (x)، وsin هو الإحداثية العمودية (y) متاع النقطة على الدائرة.'}},
   {h:'Valeurs remarquables',html:`<ul><li>0 : cos = 1, sin = 0</li><li>π/6 : cos = √3/2, sin = 1/2</li><li>π/4 : cos = √2/2, sin = √2/2</li><li>π/3 : cos = 1/2, sin = √3/2</li><li>π/2 : cos = 0, sin = 1</li></ul>`,
    note:{t:'trick',text:'<span>باش تحفظهم:</span> sin ياخذ 0، 1/2، √2/2، √3/2، 1. وcos يمشي بالعكس.'}},
   {h:'Radians et degrés',html:`<p>π radians = 180°. Pour convertir des degrés en radians, on multiplie par π/180.</p>`,
    note:{t:'warn',text:'انتبه: كي تخدم بالـ radians، لازم الآلة الحاسبة تكون على mode RAD، موش DEG.'}}],
  fiche:{points:['M(x) = (cos x, sin x) sur le cercle unité','cos² x + sin² x = 1','π rad = 180°','Valeurs de 0, π/6, π/4, π/3, π/2'],formula:'cos² x + sin² x = 1',pieges:['Calculatrice en degrés au lieu de radians','Confondre cos et sin','Oublier que les valeurs sont entre −1 et 1']}}),

 S('4',['maths','sexp','tech'],'Physique','Dipôle RC','Charge d\'un condensateur à travers une résistance',{id:'phys-rc',min:20,
  blocks:[
   {h:'Équation différentielle',html:`<p>On applique un échelon de tension E à l'ensemble R et C en série. La loi des mailles donne :</p><div class="formula">τ · du<sub>C</sub>/dt + u<sub>C</sub> = E, avec τ = R·C</div>`,
    note:{t:'idea',text:'الكوندونساتور كيما بيدون ماء يتعمّر. في الأول يتعمّر بسرعة، وبعدها يبطّأ حتى يوصل لـ E.'}},
   {h:'Solution',html:`<div class="formula">u<sub>C</sub>(t) = E (1 − e<sup>−t/τ</sup>)</div><p>À t = τ, u<sub>C</sub> ≈ 0,63 E. À t = 5τ, le condensateur est chargé à plus de 99 %. Le courant vaut i(t) = (E/R) e<sup>−t/τ</sup>.</p>`,
    note:{t:'trick',text:'<span>τ = R × C:</span> كل ما R ولا C تكبر، التعمير يطول. في 5τ نعتبرو الشحن كمل.'}},
   {h:'Unités',html:`<p>R en ohms (Ω), C en farads (F), τ en secondes (s).</p>`,
    note:{t:'warn',text:'ما تنساش تحوّل µF لـ F قبل ما تحسب τ. 1 µF = 10⁻⁶ F.'}}],
  fiche:{points:['τ = R·C (en secondes)','u_C(t) = E(1 − e^(−t/τ))','i(t) = (E/R)·e^(−t/τ)','À t = τ : u_C ≈ 0,63 E','Régime permanent après 5τ : i = 0, u_C = E'],formula:'τ = R · C',pieges:['Oublier de convertir µF en F','Confondre charge et décharge','Lire τ à 63 % de la valeur finale, pas à 50 %']}}),
 S('4',['maths','sexp','tech'],'Physique','Dipôle RL','Établissement du courant dans une bobine',{id:'phys-rl',min:20,
  blocks:[
   {h:'Équation différentielle',html:`<p>On ferme l'interrupteur sur un échelon de tension E, avec une bobine idéale (résistance interne nulle) en série avec R. Loi des mailles :</p><div class="formula">L · di/dt + R · i = E, avec τ = L / R</div>`,
    note:{t:'idea',text:'البوبين تكره التغيير: ما تخليش التيار يطلع فجأة. يطلع شوية شوية حتى يوصل E/R.'}},
   {h:'Solution',html:`<div class="formula">i(t) = (E/R) (1 − e<sup>−t/τ</sup>)</div><p>En régime permanent, la bobine se comporte comme un simple fil : i = E/R et la tension à ses bornes est nulle. À t = τ, i vaut environ 63 % de sa valeur finale.</p>`,
    note:{t:'trick',text:'<span>τ = L / R:</span> كل ما L تكبر، التيار يتأخر أكثر. وR كبيرة تخليه يوصل أسرع.'}},
   {h:'Continuité du courant',html:`<p>Le courant dans une bobine est <b>continu</b> : il ne peut pas sauter instantanément. La tension à ses bornes peut, elle, varier brusquement.</p>`,
    note:{t:'warn',text:'انتبه: τ في RC هو R×C، وفي RL هو L/R. ما تخلطش بين القانونين في الباك.'}}],
  fiche:{points:['τ = L / R (en secondes)','i(t) = (E/R)(1 − e^(−t/τ))','Le courant est continu dans la bobine','Régime permanent : i = E/R, bobine = fil'],formula:'τ = L / R',pieges:['Confondre τ = L/R (RL) et τ = R·C (RC)','Dire que la tension de la bobine est continue','Oublier la résistance interne si la bobine n\'est pas idéale']}}),
 S('4',['maths','sexp'],'Physique','Oscillations électriques','Circuit RLC libre'),

 S('1',['tc'],'Mathématiques','Nombres et calculs','Ensembles de nombres',{id:'maths-ensembles',free:false,min:10,
  blocks:[
   {h:'Les ensembles',html:`<ul><li><b>ℕ</b> : entiers naturels 0, 1, 2…</li><li><b>ℤ</b> : entiers relatifs, avec les négatifs</li><li><b>ℚ</b> : rationnels, écrits a/b avec b ≠ 0</li><li><b>ℝ</b> : réels, avec aussi π ou √2</li></ul><div class="formula">ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</div>`,
    note:{t:'idea',text:'كيما الدمى الروسية: ℕ داخل ℤ، وℤ داخل ℚ، وℚ داخل ℝ.'}},
   {h:'Rationnel ou non ?',html:`<p>1/3 = 0,333… est rationnel : son développement décimal est périodique. √2 est <b>irrationnel</b> : son développement ne se répète jamais.</p>`,
    note:{t:'trick',text:'<span>تحبّ تعرف؟</span> كان تنجم تكتبو a/b، يبقى rationnel. كان لا، يبقى irrationnel.'}},
   {h:'Appartenance',html:`<p>On écrit −3 ∈ ℤ mais −3 ∉ ℕ. Le symbole ∈ relie un élément à un ensemble. Le symbole ⊂ relie deux ensembles.</p>`,
    note:{t:'warn',text:'انتبه: ∈ للعنصر، ⊂ للمجموعة. كتبت 3 ⊂ ℕ تكون غلطة.'}}],
  fiche:{points:['ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ','ℚ : a/b avec b ≠ 0','√2 et π sont irrationnels','∈ pour un élément, ⊂ pour un ensemble'],formula:'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ',pieges:['Écrire 3 ⊂ ℕ au lieu de 3 ∈ ℕ','Oublier que 0 est dans ℕ','Dire que 0,333… est irrationnel']}}),
 S('1',['tc'],'Sciences physiques','Mouvement','Vitesse et trajectoire',{id:'phys-vitesse',free:false,min:11,
  blocks:[
   {h:'La vitesse moyenne',html:`<div class="formula">v = d / t</div><p>d est la distance parcourue (m ou km) et t la durée (s ou h). Exemple : 120 km en 2 h donne v = 60 km/h.</p>`,
    note:{t:'idea',text:'السرعة تقلّك قداش تقطع من مسافة في كل ساعة ولا في كل ثانية.'}},
   {h:'Changer d\'unité',html:`<p>1 m/s = 3,6 km/h. Pour passer de km/h à m/s, on divise par 3,6.</p><p>Exemple : 72 km/h = 20 m/s.</p>`,
    note:{t:'trick',text:'<span>من km/h لـ m/s:</span> تقسم على 3,6. ومن m/s لـ km/h: تضرب في 3,6.'}},
   {h:'Trajectoire et référentiel',html:`<p>La <b>trajectoire</b> est la ligne décrite par un point en mouvement : rectiligne, circulaire ou courbe. Elle dépend du <b>référentiel</b> choisi : un passager est immobile par rapport au train mais en mouvement par rapport au quai.</p>`,
    note:{t:'warn',text:'انتبه: ما نقولوش "يتحرك" بلا ما نحدّدو بالنسبة لشكون. لازم دايما نذكرو الréférentiel.'}}],
  fiche:{points:['v = d / t','1 m/s = 3,6 km/h','Trajectoire : rectiligne, circulaire ou courbe','Le mouvement dépend du référentiel'],formula:'v = d / t',pieges:['Mélanger km avec s, ou m avec h','Multiplier au lieu de diviser par 3,6','Ne pas préciser le référentiel']}})
];

const A=['all'],I=['info'],M='Informatique';
const NEW_OPS=S('2',A,M,'Opérations élémentaires et structures de données simples','Variables, types et opérations',{id:'info-operations',min:12,
  blocks:[
   {h:'Variable et type',html:`<p>Une <b>variable</b> est une case mémoire qui porte un nom et un <b>type</b> : Entier, Réel, Caractère, Chaîne, Booléen. Elle ne peut contenir qu'une valeur de son type.</p><pre>Objet | Type / Nature
a, b  | Entier
nom   | Chaîne de caractères
ok    | Booléen</pre>`,
    note:{t:'idea',text:'المتغير كيما صندوق عليه اسم. وكل صندوق يحمل كان نوع واحد: صندوق الأرقام ما يحملش كلام.'}},
   {h:'Affectation et opérations',html:`<p>L'affectation se note <b>←</b>. Opérateurs arithmétiques : + − * / div mod.</p><ul><li>17 div 5 = 3 (le quotient entier)</li><li>17 mod 5 = 2 (le reste)</li></ul>`,
    note:{t:'trick',text:'<span>div و mod:</span> 17 = 5 × 3 + 2. div يعطيك 3 (الخارج)، mod يعطيك 2 (الباقي).'}},
   {h:'Un algorithme complet',html:`<pre>Algorithme Somme
TDO : a, b, s : Entier
Début
   Écrire("a = ") ; Lire(a)
   Écrire("b = ") ; Lire(b)
   s ← a + b
   Écrire("Somme = ", s)
Fin</pre>`,
    note:{t:'warn',text:'انتبه: ← موش =. s ← a + b يعني حطّ في s مجموع a وb. وترتيب الأسطر يهمّ: اقرا a وb قبل ما تحسب s.'}}],
  fiche:{points:['Variable = nom + type + valeur','Types : Entier, Réel, Caractère, Chaîne, Booléen','Affectation : v ← expression','div = quotient entier, mod = reste','Structure : Algorithme, TDO, Début, Fin'],formula:'a = b × (a div b) + (a mod b)',pieges:['Écrire = au lieu de ←','Calculer avant d\'avoir lu les données','Affecter une valeur d\'un autre type']}});
const NEW_CTRL=S('2',A,M,'Les structures de contrôle simples','Si, Sinon et Selon',{id:'info-controle',min:13,
  blocks:[
   {h:'La condition simple',html:`<pre>Si (condition) alors
   traitement 1
Sinon
   traitement 2
Fin Si</pre><p>Exemple : parité d'un entier n.</p><pre>Si (n mod 2 = 0) alors
   Écrire("pair")
Sinon
   Écrire("impair")
Fin Si</pre>`,
    note:{t:'idea',text:'Si كيما مفترق طرق: الشرط صحيح؟ تمشي في طريق. غالط؟ تمشي في الطريق الآخر.'}},
   {h:'Conditions composées',html:`<p>On combine des conditions avec <b>ET</b>, <b>OU</b>, <b>NON</b>.</p><pre>Si (note &gt;= 0) ET (note &lt;= 20) alors
   Écrire("note valide")
Fin Si</pre>`,
    note:{t:'warn',text:'ET معناها الشروط الكل لازم صحاح. OU يكفي واحد صحيح. برشا يغلطو بينهم.'}},
   {h:'Choix multiple : Selon',html:`<pre>Selon (jour) faire
   1 : Écrire("Lundi")
   2 : Écrire("Mardi")
   Sinon : Écrire("Autre")
Fin Selon</pre><p>Selon remplace une série de Si imbriqués quand on teste une même variable.</p>`,
    note:{t:'trick',text:'<span>نصيحة:</span> كان تقارن نفس المتغير بقيم برشا، استعمل Selon. يخليلك الكود أنظف من Si في Si في Si.'}}],
  fiche:{points:['Si … alors … Sinon … Fin Si','ET : toutes vraies ; OU : au moins une vraie','NON inverse une condition','Selon pour plusieurs valeurs d\'une même variable'],formula:'Si (condition) alors … Sinon … Fin Si',pieges:['Oublier Fin Si','Mélanger ET et OU','Écrire 0 <= x <= 20 en une seule condition (il faut deux conditions avec ET)']}});
const NEW_POUR=S('2',A,M,'La structure itérative Pour','La boucle Pour',{id:'info-pour',free:true,min:12,
  blocks:[
   {h:'Principe',html:`<p>La boucle <b>Pour</b> répète un traitement un nombre de fois <b>connu à l'avance</b>. Le compteur i prend toutes les valeurs de la borne de départ à la borne d'arrivée.</p><pre>Pour i de 1 à n faire
   traitement
Fin Pour</pre><p>Nombre de tours : n − 1 + 1 = n.</p>`,
    note:{t:'idea',text:'تعاود نفس الخدمة عدد معروف من المرات. وi هو العدّاد: يبدا بـ1 ويزيد بواحد في كل دورة حتى يوصل n.'}},
   {h:'Somme des n premiers entiers',html:`<pre>s ← 0
Pour i de 1 à n faire
   s ← s + i
Fin Pour
Écrire(s)</pre>`,
    note:{t:'trick',text:'<span>القاعدة:</span> في الجمع نبداو بـ 0، وفي الضرب نبداو بـ 1. وإلا النتيجة تتخرب.'}},
   {h:'Factorielle',html:`<pre>f ← 1
Pour i de 2 à n faire
   f ← f * i
Fin Pour
Écrire(f)</pre><p>Avec n = 4 : f = 1 × 2 × 3 × 4 = 24.</p>`,
    note:{t:'warn',text:'انتبه: ما تبدّلش قيمة i داخل boucle Pour. هو يتبدّل وحدو في كل دورة.'}}],
  fiche:{points:['Pour i de d à f : nombre de tours connu','Nombre de tours = f − d + 1','Somme : s ← 0 puis s ← s + i','Produit : p ← 1 puis p ← p * i'],formula:'tours = f − d + 1',pieges:['Initialiser une somme à 1 ou un produit à 0','Modifier i dans la boucle','Se tromper d\'une unité sur la borne']}});
const NEW_SP=S('3',I,M,'Les sous-programmes','Fonctions et procédures',{id:'info-sous-programmes',min:17,
  blocks:[
   {h:'La fonction',html:`<p>Une <b>fonction</b> reçoit des paramètres et <b>retourne une valeur</b>.</p><pre>Fonction carre (x : Entier) : Entier
Début
   Retourner x * x
Fin</pre><p>Appel : y ← carre(5)  donne  y = 25.</p>`,
    note:{t:'idea',text:'الfonction كيما آلة: تحطلها حاجة (paramètre) وتخرجلك نتيجة وحدة.'}},
   {h:'La procédure',html:`<p>Une <b>procédure</b> réalise une tâche (afficher, remplir un tableau) et ne retourne pas de valeur par son nom.</p><pre>Procédure Afficher (T : Tab ; n : Entier)
Début
   Pour i de 1 à n faire
      Écrire(T[i])
   Fin Pour
Fin</pre>`,
    note:{t:'trick',text:'<span>كيفاش تختار؟</span> تحب نتيجة وحدة؟ fonction. تحب تعمل خدمة (afficher، remplir)؟ procédure.'}},
   {h:'Paramètres',html:`<p>Les paramètres <b>formels</b> sont dans la définition (x). Les paramètres <b>effectifs</b> sont les valeurs fournies à l'appel (5). Ils doivent correspondre en nombre, en ordre et en type.</p>`,
    note:{t:'warn',text:'انتبه: عدد الparamètres ونوعهم وقت الاستدعاء لازم يطابقو التعريف، وإلا غلطة.'}}],
  fiche:{points:['Fonction : retourne une valeur','Procédure : exécute une tâche','Paramètres formels (définition) et effectifs (appel)','Une fonction s\'utilise dans une expression : y ← f(x)'],formula:'Fonction nom (p : Type) : Type',pieges:['Oublier Retourner dans une fonction','Appeler avec le mauvais nombre de paramètres','Utiliser une variable locale hors de son sous-programme']}});
const NEW_ARITH=S('3',I,M,'Les algorithmes arithmétiques','PGCD et nombre premier',{id:'info-arith',min:18,
  blocks:[
   {h:'PGCD : algorithme d\'Euclide',html:`<p>PGCD(a, b) = PGCD(b, a mod b). On s'arrête quand le reste est nul.</p><pre>Fonction pgcd (a, b : Entier) : Entier
Début
   Tant que (b ≠ 0) faire
      r ← a mod b
      a ← b
      b ← r
   Fin Tant que
   Retourner a
Fin</pre><p>Exemple : pgcd(48, 18) : 48 mod 18 = 12 ; 18 mod 12 = 6 ; 12 mod 6 = 0, donc 6.</p>`,
    note:{t:'idea',text:'نقسّم a على b، ونعاود بـ(b، الباقي) حتى الباقي يولي 0. آخر عدد ما قسمناش بيه هو PGCD.'}},
   {h:'PPCM',html:`<p>Une fois le PGCD connu : <b>PPCM(a, b) = a × b / PGCD(a, b)</b>.</p>`,
    note:{t:'trick',text:'<span>اختصار:</span> ما تحسبش PPCM من الصفر. احسب PGCD وبعد طبّق القانون.'}},
   {h:'Nombre premier',html:`<p>n est premier si n ≥ 2 et n n'a aucun diviseur entre 2 et √n.</p><pre>Fonction premier (n : Entier) : Booléen
Début
   Si (n &lt; 2) alors Retourner faux
   i ← 2
   Tant que (i * i &lt;= n) ET (n mod i ≠ 0) faire
      i ← i + 1
   Fin Tant que
   Retourner (i * i &gt; n)
Fin</pre>`,
    note:{t:'warn',text:'انتبه: 0 و1 موش premier. وما تحتاجش تدور حتى n، يكفي حتى √n (i*i ≤ n).'}}],
  fiche:{points:['PGCD(a, b) = PGCD(b, a mod b)','Arrêt quand b = 0, résultat a','PPCM = a × b / PGCD','n premier : n ≥ 2, aucun diviseur de 2 à √n'],formula:'pgcd(a, b) = pgcd(b, a mod b)',pieges:['Dire que 1 est premier','Tester les diviseurs jusqu\'à n au lieu de √n','Échanger mal a, b et r dans Euclide']}});
const NEW_REC=S('3',I,M,'Les algorithmes de recherche','Recherche séquentielle et dichotomique',{id:'info-recherche',min:18,
  blocks:[
   {h:'Recherche séquentielle',html:`<p>On parcourt le tableau case par case jusqu'à trouver x ou arriver à la fin.</p><pre>Fonction present (T : Tab ; n, x : Entier) : Booléen
Début
   i ← 1
   Tant que (i &lt;= n) ET (T[i] ≠ x) faire
      i ← i + 1
   Fin Tant que
   Retourner (i &lt;= n)
Fin</pre>`,
    note:{t:'idea',text:'كيما تقلّب على نظّارتك: تشوف في كل بلاصة وحدة بوحدة حتى تلقاها ولا تكمل المكان.'}},
   {h:'Recherche dichotomique',html:`<p>Condition : le tableau doit être <b>trié</b>. On compare x à l'élément du milieu, puis on garde la bonne moitié.</p><pre>d ← 1 ; f ← n ; trouve ← faux
Tant que (d &lt;= f) ET (trouve = faux) faire
   m ← (d + f) div 2
   Si (T[m] = x) alors
      trouve ← vrai
   Sinon
      Si (x &lt; T[m]) alors f ← m - 1
      Sinon d ← m + 1
      Fin Si
   Fin Si
Fin Tant que</pre>`,
    note:{t:'trick',text:'<span>كيما القاموس:</span> تفتح في النصف، وتعرف في أي جيهة الكلمة، وترمي النصف الآخر. التابلو لازم يكون مرتب.'}},
   {h:'Quel choix ?',html:`<p>Séquentielle : fonctionne sur n'importe quel tableau, jusqu'à n comparaisons. Dichotomique : tableau trié obligatoire, environ log₂(n) comparaisons.</p>`,
    note:{t:'warn',text:'انتبه: كان التابلو موش مرتب، الrecherche dichotomique تعطيك نتيجة غالطة.'}}],
  fiche:{points:['Séquentielle : tout tableau, jusqu\'à n comparaisons','Dichotomique : tableau trié, environ log₂(n) comparaisons','m ← (d + f) div 2','Si x < T[m] alors f ← m − 1, sinon d ← m + 1'],formula:'m ← (d + f) div 2',pieges:['Utiliser la dichotomie sur un tableau non trié','Boucle infinie : oublier m − 1 ou m + 1','Lire T[i] avec i > n dans la recherche séquentielle']}});
const NEW_INS=S('4',I,M,'Tri d\'un tableau à une dimension','Le tri par insertion',{id:'info-tri-insertion',min:16,
  blocks:[
   {h:'Principe',html:`<p>On garde une partie gauche déjà triée. À chaque tour, on prend l'élément suivant et on l'<b>insère</b> à sa place en décalant les plus grands vers la droite.</p>`,
    note:{t:'idea',text:'كيما ترتب ورق اللعب في يدك: تاخذ كارطة جديدة وتحطها في بلاصتها بين اللي رتبتهم.'}},
   {h:'Algorithme',html:`<pre>Pour i de 2 à n faire
   x ← T[i]
   j ← i - 1
   Tant que (j &gt;= 1) ET (T[j] &gt; x) faire
      T[j + 1] ← T[j]
      j ← j - 1
   Fin Tant que
   T[j + 1] ← x
Fin Pour</pre>`,
    note:{t:'warn',text:'انتبه: j >= 1 لازم تجي قبل T[j] > x. وإلا تقرا T[0] وهذي كاسة موش موجودة.'}},
   {h:'Décaler, pas échanger',html:`<p>On décale d'abord, puis on écrit x une seule fois à la fin. C'est ce qui rend le tri par insertion rapide sur un tableau presque trié.</p>`,
    note:{t:'trick',text:'<span>فكرة:</span> نحفظ T[i] في x، نزحزحو الكبار، وبعد نكتبو x في المكان الفارغ.'}}],
  fiche:{points:['Partie gauche triée, on insère T[i]','Décaler les éléments plus grands que x','Placer x en T[j+1]','Boucle externe de 2 à n'],formula:'T[j + 1] ← x',pieges:['Tester T[j] avant j >= 1','Oublier de sauvegarder T[i] dans x','Écrire x en T[j] au lieu de T[j + 1]']}});
const KEEP=id=>{const l=LESSONS_OLD.find(x=>x.id===id);l.sections=I;return l};
const LESSONS_V1=[NEW_OPS,NEW_CTRL,NEW_POUR,
 KEEP('info-tableaux'),KEEP('info-tant-que'),NEW_SP,
 S('3',I,M,'Les sous-programmes','Sous-programmes et chaînes de caractères'),NEW_ARITH,NEW_REC,
 KEEP('info-tri-bulles'),KEEP('info-tri-selection'),NEW_INS,
 S('4',I,M,'Qt Designer','Créer une interface avec Qt Designer'),
 S('4',I,M,'Préparation au Bac pratique','Sujets de bac pratique corrigés'),
 S('4',I,M,'Préparation au Bac théorique','Sujets de bac théorique corrigés'),
 S('4',I,M,'Fiche résumé','Les modules incontournables'),
];

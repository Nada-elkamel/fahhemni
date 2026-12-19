// Programme par classe (structure alignée sur le programme officiel d'informatique : 2ème, 3ème, Bac).
const info_bases=N('3',I,P3,'Conversions de bases','Binaire, octal et hexadécimal','info-bases',18,[
 B('Les bases',`<p>Un même nombre s'écrit en <b>base 10</b> (chiffres 0 à 9), <b>base 2</b> (0 et 1), <b>base 8</b> (0 à 7) ou <b>base 16</b> (0 à 9, puis A = 10, B = 11, C = 12, D = 13, E = 14, F = 15).</p>`,'idea','القاعدة هي عدد الرموز اللي نستعملوهم. في الbinaire عندنا رمزين برك: 0 و1.'),
 B('Décimal vers binaire',`<p>On divise par 2 jusqu'à obtenir 0, puis on lit les restes <b>de bas en haut</b>. Exemple : 25 s'écrit 11001 en binaire.</p><pre>25 = 2 × 12 + 1
12 = 2 × 6 + 0
6  = 2 × 3 + 0
3  = 2 × 1 + 1
1  = 2 × 0 + 1</pre>`,'warn','انتبه: الباقي نكتبوه من الآخر للأول، موش بالترتيب اللي حسبناهم بيه.'),
 B('Binaire vers décimal, octal et hexadécimal',`<p>1101₂ = 1×8 + 1×4 + 0×2 + 1×1 = 13. Pour l'hexadécimal, on groupe les bits <b>4 par 4</b> : 1101 0111₂ = D7₁₆. Pour l'octal, on groupe <b>3 par 3</b>.</p>`,'trick','اختصار|: كل 4 bits يتبدلو برقم hexa واحد، وكل 3 bits برقم octal واحد.'),
 B('Algorithme',`<pre>Fonction dec_bin (n : Entier) : Chaîne
Début
   ch ← ""
   Tant que (n ≠ 0) faire
      ch ← concat(convch(n mod 2), ch)
      n ← n div 2
   Fin Tant que
   Retourner ch
Fin</pre>`,'idea','نقسّمو على 2 ونحطو الباقي في اليسار من الشاينة، وهكّا الباقي يتحط من الآخر للأول وحدو.')],
 F(['Base b : b symboles','Décimal vers base b : divisions successives, restes lus de bas en haut','Binaire vers décimal : somme des puissances de 2','Hexadécimal : 4 bits = 1 chiffre','A = 10 … F = 15'],'n = b × (n div b) + (n mod b)',['Lire les restes dans le mauvais sens','Oublier que A à F valent 10 à 15','Regrouper les bits depuis la gauche au lieu de la droite']));
const info_enreg=N('3',I,P3,'Enregistrements','Enregistrements et tableaux d\'enregistrements','info-enreg',18,[
 B('Définition',`<p>Un <b>enregistrement</b> regroupe plusieurs champs de types <b>différents</b>, sous un même nom. On accède à un champ avec un point.</p><pre>Type Eleve = Enregistrement
   nom : Chaîne
   moy : Réel
Fin Eleve
e : Eleve
e.nom ← "Sami"
e.moy ← 14.5</pre>`,'idea','الtableau عناصرو كلهم من نفس النوع. الenregistrement كيما بطاقة تلميذ: فيها اسم ومعدّل وقسم، أنواع مختلفة.'),
 B('Tableau d\'enregistrements',`<p>Pour gérer une classe, on crée un tableau dont chaque case est un enregistrement.</p><pre>T : Tableau de 30 Eleve
Pour i de 1 à n faire
   Lire(T[i].nom)
   Lire(T[i].moy)
Fin Pour</pre>`,'trick','القراءة|: T[i].nom يعني: التلميذ نمرة i، وبعد اسمو.'),
 B('Exemple : meilleur élève',`<pre>p ← 1
Pour i de 2 à n faire
   Si (T[i].moy &gt; T[p].moy) alors p ← i
Fin Pour
Écrire(T[p].nom)</pre>`,'warn','انتبه: نقارنو الchamp (T[i].moy) موش الenregistrement كامل. المقارنة تكون بين حاجات من نفس النوع.')],
 F(['Enregistrement : champs de types différents','Accès : variable.champ','Tableau d\'enregistrements : T[i].champ','Un champ peut lui-même être un tableau'],'T[i].champ',['Comparer deux enregistrements entiers','Oublier de déclarer le type avant la variable','Écrire T.champ[i] au lieu de T[i].champ']));
const info_recur=N('3',I,P3,'Algorithmes récurrents','Suites définies par récurrence','info-recur',17,[
 B('Principe',`<p>Une suite récurrente est donnée par son premier terme et une relation qui donne chaque terme à partir du précédent. Par exemple u₀ = 2 et uₙ₊₁ = 3uₙ − 1, ce qui donne 2, 5, 14, 41…</p><pre>u ← 2
Pour i de 1 à n faire
   u ← 3 * u - 1
Fin Pour
Écrire(u)</pre>`,'idea','ما نخزّنوش الأعداد الكل. نحافظو كان على آخر قيمة u، ونبدّلوها في كل دورة.'),
 B('Fibonacci',`<p>F₁ = 1, F₂ = 1, puis Fₙ = Fₙ₋₁ + Fₙ₋₂.</p><pre>a ← 0
b ← 1
Pour i de 2 à n faire
   c ← a + b
   a ← b
   b ← c
Fin Pour
Écrire(b)</pre><p>Pour n = 5, on obtient 5.</p>`,'trick','الترتيب|: c ← a + b أول، وبعدها a ← b، وبعدها b ← c. كان قلبت الترتيب تخسر قيمة.'),
 B('Chercher un rang',`<p>Pour trouver le premier rang n tel que uₙ ≥ 1000, on ne connaît pas le nombre de tours : on utilise Tant que.</p><pre>u ← 2 ; n ← 0
Tant que (u &lt; 1000) faire
   u ← 3 * u - 1
   n ← n + 1
Fin Tant que
Écrire(n)</pre>`,'warn','انتبه: كان تعرف عدد الدورات استعمل Pour. كان تدور على أول رتبة تحقق شرط، استعمل Tant que.')],
 F(['Premier terme + relation de récurrence','On garde seulement le terme précédent','Rang inconnu : Tant que','Fibonacci : variables a, b, c'],'u ← f(u)',['Écraser une variable avant de l\'avoir utilisée','Mal initialiser le premier terme','Écrire n au lieu de n - 1 tours']));
const info_approx=N('3',I,P3,'Algorithmes d\'approximation et d\'optimisation','Valeurs approchées et extremums','info-approx',20,[
 B('Approcher une racine par dichotomie',`<p>On cherche √2 dans [1, 2] avec une précision eps. On coupe l'intervalle en deux et on garde la moitié qui contient la racine.</p><pre>d ← 1 ; f ← 2
Tant que (f - d &gt; eps) faire
   m ← (d + f) / 2
   Si (m * m &gt; 2) alors f ← m
   Sinon d ← m
   Fin Si
Fin Tant que
Écrire((d + f) / 2)</pre>`,'idea','نقصّ المجال للنصف في كل مرة حتى يولي صغير بالقدّ اللي نحبّو (eps).'),
 B('Approcher par une somme',`<p>π/4 = 1 − 1/3 + 1/5 − 1/7 + … On additionne n termes.</p><pre>p ← 0 ; s ← 1
Pour k de 0 à n faire
   p ← p + s / (2 * k + 1)
   s ← -s
Fin Pour
Écrire(4 * p)</pre>`,'trick','الإشارة|: s يبدّل بين 1 و −1 في كل دورة. هكّا نتحصّلو على + − + −.'),
 B('Optimisation par balayage',`<p>Pour trouver le maximum d'une fonction f sur [a, b], on teste des valeurs espacées d'un pas h.</p><pre>x ← a ; best ← f(a)
Tant que (x &lt;= b) faire
   Si (f(x) &gt; best) alors best ← f(x)
   x ← x + h
Fin Tant que</pre>`,'warn','انتبه: كل ما الpas h يصغر، الدقة تزيد لكن الخدمة تطول. لازم توازن بين الدقتين.')],
 F(['Dichotomie : couper l\'intervalle en deux','Arrêt quand la largeur ≤ eps','Série : additionner assez de termes','Balayage : tester des valeurs avec un pas h'],'|f − d| ≤ eps',['Choisir la mauvaise moitié','Oublier de mettre à jour d ou f','Pas h trop grand ou trop petit']));
const info_fich=N('3',I,P3,'Fichiers','Fichiers texte et fichiers d\'enregistrements','info-fichiers',20,[
 B('Écrire dans un fichier texte',`<pre>f = open("notes.txt", "w", encoding="utf-8")
f.write("Sami;15\\n")
f.write("Aya;17\\n")
f.close()</pre><p>Mode <b>"w"</b> écrit (et efface l'ancien contenu), <b>"a"</b> ajoute à la fin, <b>"r"</b> lit.</p>`,'idea','الfichier كيما كراس على الdisque. تفتحو، تكتب فيه ولا تقرا منو، وتسكّرو في الآخر.'),
 B('Lire un fichier texte',`<pre>f = open("notes.txt", "r", encoding="utf-8")
for ligne in f:
    nom, note = ligne.strip().split(";")
    print(nom, note)
f.close()</pre>`,'warn','انتبه: كل ligne فيها \\n في الآخر. استعمل strip() باش تنحّيه.'),
 B('Fichier d\'enregistrements',`<pre>import pickle
e = {"nom": "Sami", "moy": 14.5}
f = open("eleves.dat", "wb")
pickle.dump(e, f)
f.close()

f = open("eleves.dat", "rb")
e = pickle.load(f)
f.close()</pre><p>Un fichier d'enregistrements garde des objets entiers, pas seulement du texte.</p>`,'trick','فكرة|: pickle يخزّن الenregistrement كيما هو، وكي تحبّو ترجّعو تعمل load.')],
 F(['open(nom, mode) puis close()','Modes : "r" lire, "w" écrire, "a" ajouter','Texte : write, lecture ligne par ligne','Enregistrements : pickle.dump et pickle.load'],'f = open("nom", "mode")',['Oublier close()','Utiliser "w" et effacer le fichier','Oublier strip() à la lecture']));

const POOL=[...LESSONS_OLD,...LESSONS_V1,...LESSONS_V2,sp_chaine,sp_tab,bac_mat,qt,ac1,ac2,ac3,exp,pd1,pd2,pd3,info_bases,info_enreg,info_recur,info_approx,info_fich];
const byIdPool=id=>POOL.find(l=>l.id===id&&!l.soon);
const CH={
 'info-operations':'Opérations élémentaires et types de données','info-sp-chaine':'Opérations élémentaires et types de données',
 'info-controle':'Les structures conditionnelles (Si … Sinon)','info-pour':'La boucle Pour','info-tableaux':'Les tableaux à une dimension',
 'info-tant-que':'Les boucles Répéter et Tant que','info-sous-programmes':'Les sous-programmes : fonctions et procédures','info-sp-tableau':'Les sous-programmes et les tableaux',
 'info-arith':'Les algorithmes arithmétiques','info-recherche':'Les algorithmes de recherche','info-bac-matrices':'Les matrices (tableaux à deux dimensions)',
 'info-tri-bulles':'Le tri à bulles','info-tri-selection':'Le tri par sélection','info-tri-insertion':'Le tri par insertion',
 'info-bases':'Les conversions de bases (binaire, octal, hexadécimal)','info-enreg':'Les enregistrements et les tableaux d\'enregistrements',
 'info-recur':'Les algorithmes récurrents','info-approx':'Les algorithmes d\'approximation et d\'optimisation','info-fichiers':'Les fichiers (texte et d\'enregistrements)',
 'info-qt':'Qt Designer et le Bac pratique',
 'info-access-1':'Concepts et création d\'une base de données','info-access-2':'Les requêtes de sélection','info-access-3':'Les requêtes action et l\'importation',
 'info-export':'Exporter les données d\'Access (CSV, Excel)','info-pandas-1':'Python minimum et premiers pas avec Pandas','info-pandas-2':'Manipuler un DataFrame','info-pandas-3':'Analyser et représenter les données avec Pandas'
};
// Un nouveau cours : Répéter ... Jusqu'à
byIdPool('info-tant-que').blocks.splice(1,0,B('La boucle Répéter',`<pre>Répéter
   Lire(n)
Jusqu'à (n &gt; 0)</pre><p>Le traitement s'exécute <b>au moins une fois</b>, puis on teste la condition d'arrêt. La boucle s'arrête quand la condition devient <b>vraie</b>.</p>`,'warn','انتبه: في Répéter الشرط هو شرط الإيقاف (نوقفو كي يصير صحيح). في Tant que العكس: نكمّلو كان الشرط صحيح.'));
const seen=new Set();
const LESSONS=POOL.filter(l=>!l.soon&&!seen.has(l.id)&&seen.add(l.id)&&CH[l.id]);
LESSONS.forEach(l=>{l.chapter=CH[l.id];l.subject='Informatique';l.free=false});
const byId=id=>LESSONS.find(l=>l.id===id);
const OPS=['info-operations','info-sp-chaine','info-controle','info-pour'],SP2=['info-tableaux','info-tant-que','info-sous-programmes','info-sp-tableau'];
const T=ids=>ids.map(id=>({id})),R=ids=>ids.map(id=>({id,rev:true}));
const TOC={
 '2|sci':T(OPS),'2|info':T([...OPS,...SP2]),
 '3|sci':[...T([...SP2,'info-arith','info-recherche']),...R(OPS)],
 '3|info':[...T(['info-arith','info-recherche','info-bac-matrices','info-tri-bulles','info-tri-selection','info-bases','info-enreg','info-recur','info-approx','info-fichiers','info-qt']),...R([...OPS,...SP2])],
 '4|eco':T(['info-access-1','info-access-2','info-access-3','info-export','info-pandas-1','info-pandas-2','info-pandas-3'])
};
const BAC=[...T(['info-tri-bulles','info-tri-selection','info-tri-insertion','info-qt']),...R([...OPS,...SP2,'info-arith','info-recherche'])];
TOC['4|sci']=BAC;TOC['4|info']=BAC;
function locate(id){let r=null;for(const k in TOC){const e=TOC[k].find(x=>x.id===id);if(!e)continue;if(!r||(r.rev&&!e.rev)||(r.rev===!!e.rev&&k.endsWith('|info')&&!r.k.endsWith('|info')))r={k,rev:!!e.rev}}return r?r.k.split('|'):['3','info']}
Object.assign(EX,{
'info-bases':[X('Débutant','Convertis 25 en binaire.','<p>25 = 2×12 + 1, 12 = 2×6 + 0, 6 = 2×3 + 0, 3 = 2×1 + 1, 1 = 2×0 + 1. On lit les restes de bas en haut : <b>11001</b>.</p>'),X('Maîtrise','Écris la fonction bin_dec(ch) qui convertit une chaîne binaire en entier.','<pre>Fonction bin_dec (ch : Chaîne) : Entier\nDébut\n   s ← 0\n   Pour i de 0 à long(ch) - 1 faire\n      s ← s * 2 + valeur(ch[i])\n   Fin Pour\n   Retourner s\nFin</pre><p>Pour "1101" : 0 → 1 → 3 → 6 → 13.</p>')],
'info-enreg':[X('Débutant','Déclare un type Produit avec nom (Chaîne), prix (Réel) et qte (Entier).','<pre>Type Produit = Enregistrement\n   nom : Chaîne\n   prix : Réel\n   qte : Entier\nFin Produit</pre>'),X('Maîtrise','Pour un tableau T de n produits, retourne le nom du produit le plus cher.','<pre>p ← 1\nPour i de 2 à n faire\n   Si (T[i].prix &gt; T[p].prix) alors p ← i Fin Si\nFin Pour\nRetourner T[p].nom</pre>')],
'info-recur':[X('Débutant','u₀ = 2 et uₙ₊₁ = 3uₙ − 1. Calcule u₁, u₂ et u₃.','<p>u₁ = 3×2 − 1 = 5, u₂ = 3×5 − 1 = 14, u₃ = 3×14 − 1 = 41.</p>'),X('Maîtrise','Avec la même suite, trouve le plus petit n tel que uₙ ≥ 1000.','<pre>u ← 2 ; n ← 0\nTant que (u &lt; 1000) faire\n   u ← 3 * u - 1\n   n ← n + 1\nFin Tant que\nÉcrire(n)</pre><p>Les termes sont 2, 5, 14, 41, 122, 365, 1094 : n = 6.</p>')],
'info-approx':[X('Débutant','Pourquoi la dichotomie s\'arrête-t-elle quand f − d ≤ eps ?','<p>La racine est toujours dans [d, f]. Si la largeur est au plus eps, tout point de l\'intervalle est à moins de eps de la racine.</p>'),X('Maîtrise','Combien d\'étapes de dichotomie pour une précision de 10⁻³ sur [1, 2] ?','<p>Après k étapes, la largeur vaut 2⁻ᵏ. On veut 2⁻ᵏ ≤ 10⁻³, donc k ≥ 10 (car 2⁻¹⁰ ≈ 0,00098).</p>')],
'info-fichiers':[X('Débutant','Écris en Python le code qui enregistre « Bonjour » dans salut.txt.','<pre>f = open("salut.txt", "w", encoding="utf-8")\nf.write("Bonjour")\nf.close()</pre>'),X('Maîtrise','Écris la fonction nb_lignes(nom) qui compte les lignes d\'un fichier texte.','<pre>def nb_lignes(nom):\n    f = open(nom, "r", encoding="utf-8")\n    n = 0\n    for ligne in f:\n        n = n + 1\n    f.close()\n    return n</pre>')]
});
LESSONS.forEach(l=>{l.ex=EX[l.id]||[]});

// Le même cours en Python (affiché à la fin de l'onglet Cours).
const PY={
'info-operations':`a = int(input("a = "))\nb = int(input("b = "))\ns = a + b\nprint("Somme =", s)\nprint(17 // 5, 17 % 5)   # div et mod`,
'info-sp-chaine':`ch = "informatique"\nprint(len(ch))        # long\nprint(ch[0])          # premier caractère\nprint(ch[2:5])        # de l'indice 2 à 4\nprint(ch.find("form"))  # position, -1 si absent\nprint(ch.upper())`,
'info-controle':`if n % 2 == 0:\n    print("pair")\nelse:\n    print("impair")\n\nif n > 0:\n    print("positif")\nelif n < 0:\n    print("négatif")\nelse:\n    print("nul")`,
'info-pour':`s = 0\nfor i in range(1, n + 1):\n    s = s + i\nprint(s)`,
'info-tableaux':`T = [0] * 10          # 10 cases, indices de 0 à 9\nfor i in range(10):\n    T[i] = int(input())\nfor i in range(10):\n    print(T[i])`,
'info-tant-que':`n = int(input())\nwhile n <= 0:\n    n = int(input())\n\n# Répéter ... Jusqu'à (n > 0)\nwhile True:\n    n = int(input())\n    if n > 0:\n        break`,
'info-sous-programmes':`def carre(x):\n    return x * x\n\ndef afficher(T, n):\n    for i in range(n):\n        print(T[i])\n\ny = carre(5)`,
'info-sp-tableau':`def somme(T, n):\n    s = 0\n    for i in range(n):\n        s = s + T[i]\n    return s\n\ndef posmax(T, n):\n    p = 0\n    for i in range(1, n):\n        if T[i] > T[p]:\n            p = i\n    return p`,
'info-arith':`def pgcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\ndef premier(n):\n    if n < 2:\n        return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return False\n        i = i + 1\n    return True`,
'info-recherche':`def present(L, x):\n    i = 0\n    while i < len(L) and L[i] != x:\n        i = i + 1\n    return i < len(L)\n\ndef dicho(L, x):\n    d, f = 0, len(L) - 1\n    while d <= f:\n        m = (d + f) // 2\n        if L[m] == x:\n            return m\n        elif x < L[m]:\n            f = m - 1\n        else:\n            d = m + 1\n    return -1`,
'info-tri-bulles':`def tri_bulles(T):\n    n = len(T)\n    echange = True\n    while echange:\n        echange = False\n        for i in range(n - 1):\n            if T[i] > T[i + 1]:\n                T[i], T[i + 1] = T[i + 1], T[i]\n                echange = True`,
'info-tri-selection':`def tri_selection(T):\n    n = len(T)\n    for i in range(n - 1):\n        pmin = i\n        for j in range(i + 1, n):\n            if T[j] < T[pmin]:\n                pmin = j\n        if pmin != i:\n            T[i], T[pmin] = T[pmin], T[i]`,
'info-tri-insertion':`def tri_insertion(T):\n    for i in range(1, len(T)):\n        x = T[i]\n        j = i - 1\n        while j >= 0 and T[j] > x:\n            T[j + 1] = T[j]\n            j = j - 1\n        T[j + 1] = x`,
'info-bases':`def dec_bin(n):\n    ch = ""\n    while n != 0:\n        ch = str(n % 2) + ch\n        n = n // 2\n    return ch\n\nprint(dec_bin(25))        # 11001\nprint(bin(25), hex(215))  # fonctions prédéfinies\nprint(int("1101", 2))     # 13`,
'info-enreg':`e = {"nom": "Sami", "moy": 14.5}\nprint(e["nom"])\n\nT = [{"nom": "Sami", "moy": 14.5}, {"nom": "Aya", "moy": 17}]\np = 0\nfor i in range(1, len(T)):\n    if T[i]["moy"] > T[p]["moy"]:\n        p = i\nprint(T[p]["nom"])`,
'info-recur':`u = 2\nfor i in range(1, n + 1):\n    u = 3 * u - 1\n\na, b = 0, 1\nfor i in range(2, n + 1):\n    a, b = b, a + b\nprint(b)`,
'info-approx':`def racine2(eps):\n    d, f = 1, 2\n    while f - d > eps:\n        m = (d + f) / 2\n        if m * m > 2:\n            f = m\n        else:\n            d = m\n    return (d + f) / 2\n\nprint(racine2(0.001))`
};
LESSONS.forEach(l=>{l.py=PY[l.id]||null});

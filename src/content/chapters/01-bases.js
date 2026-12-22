// Conventions : indices des tableaux et des chaînes à partir de 0 ; paramètres modifiables précédés de @.

Z('info-operations', {
  title: 'Types, variables et opérations', min: 35,
  blocks: [
    B(`Qu'est-ce qu'un algorithme ?`,
      hP(`Un <b>algorithme</b> est une suite d'instructions précises, écrites dans l'ordre, qui résout un problème. On l'écrit d'abord en langage algorithmique, indépendant de la machine, puis on le traduit en <b>Python</b> pour que l'ordinateur l'exécute.`,
        `Tout algorithme a la même structure : un nom, un tableau de déclaration des objets (<b>TDO</b>) qui liste les variables et leur type, puis les instructions entre <b>Début</b> et <b>Fin</b>.`) +
      hD(`Algorithme Somme
TDO : a, b, s : Entier
Début
   Écrire("a = ")
   Lire(a)
   Écrire("b = ")
   Lire(b)
   s ← a + b
   Écrire("La somme est ", s)
Fin`, `a = int(input("a = "))
b = int(input("b = "))
s = a + b
print("La somme est", s)`) +
      hP(`Un programme suit toujours trois étapes : <b>entrée</b> des données (Lire), <b>traitement</b> (les calculs), <b>sortie</b> des résultats (Écrire).`),
      'idea', 'الخوارزمية كيما وصفة طبخ: مقادير (الداتا)، خطوات بالترتيب، وفي الآخر النتيجة. وPython هو نفس الوصفة بلغة يفهمها الكمبيوتر.'),
    B(`Les variables et les types`,
      hP(`Une <b>variable</b> est une case de la mémoire qui a un <b>nom</b>, un <b>type</b> et une <b>valeur</b>. Le type dit quelles valeurs elle peut contenir et quelles opérations sont permises.`) +
      hT(['Type', 'Exemples de valeurs', 'En Python'], [
        ['Entier', '12, −5, 0', '<code>int</code>'],
        ['Réel', '3,14 ; −0,5', '<code>float</code>'],
        ['Booléen', 'Vrai, Faux', '<code>bool</code> (True, False)'],
        ['Caractère', '"a", "?"', '<code>str</code> de longueur 1'],
        ['Chaîne', '"Sami", "lycée"', '<code>str</code>'],
      ]) +
      hP(`En algorithmique, on <b>déclare</b> chaque variable dans le TDO. En Python, il n'y a pas de déclaration : le type est celui de la valeur qu'on lui donne.`) +
      hD(`TDO :
   Objet  | Type
   age    | Entier
   taille | Réel
   nom    | Chaîne
   admis  | Booléen`, `age = 17
taille = 1.75
nom = "Sami"
admis = True`),
      'trick', 'قاعدة|: كل متغير عندو إسم ونوع. الإسم يبدا بحرف، بلا فراغ، وما يتكرّرش. اختار أسماء تفهمها (moyenne أحسن من m).'),
    B(`Lire et écrire`,
      hP(`<b>Lire(x)</b> demande une valeur à l'utilisateur et la range dans <b>x</b>. <b>Écrire(…)</b> affiche des textes (entre guillemets) et des valeurs, séparés par des virgules.`,
        `Attention en Python : <code>input()</code> renvoie toujours un <b>texte</b>. Pour obtenir un nombre, il faut le convertir avec <code>int(...)</code> ou <code>float(...)</code>.`) +
      hD(`Écrire("Ta taille en m : ")
Lire(taille)
Écrire("Tu mesures ", taille, " m")`, `taille = float(input("Ta taille en m : "))
print("Tu mesures", taille, "m")`),
      'warn', 'انتبه: input في Python يرجّع دايما نص. كان تحب رقم لازم int(...) ولا float(...). كان نسيت، "3" + "4" يعطيك "34" موش 7!'),
    B(`L'affectation`,
      hP(`L'<b>affectation</b> <code>x ← expression</code> calcule l'expression à droite, puis range le résultat dans la variable à gauche. Ce n'est <b>pas</b> une égalité mathématique : <code>x ← x + 1</code> est correct et augmente x de 1.`,
        `Pour <b>échanger</b> deux variables, il faut une variable auxiliaire, sinon on perd une valeur.`) +
      hD(`aux ← a
a ← b
b ← aux`, `aux = a
a = b
b = aux

# ou, en Python seulement :
a, b = b, a`) +
      hTR(['Instruction', 'a', 'b', 'aux'], [['au départ', '5', '9', '?'], ['aux ← a', '5', '9', '5'], ['a ← b', '9', '9', '5'], ['b ← aux', '9', '5', '5']]),
      'idea', 'تصوّر عندك كاسين: واحد فيه ماء وواحد فيه عصير. باش تبدّلهم تحتاج كاس ثالث فارغ، هذا هو aux.'),
    B(`Les opérateurs arithmétiques`,
      hT(['Opération', 'Algorithme', 'Python', 'Exemple'], [
        ['Addition, soustraction', '+ et −', '+ et -', '7 + 2 = 9'],
        ['Multiplication', '*', '*', '7 * 2 = 14'],
        ['Division réelle', '/', '/', '17 / 5 = 3.4'],
        ['Quotient entier', 'div', '//', '17 div 5 = 3'],
        ['Reste de la division', 'mod', '%', '17 mod 5 = 2'],
      ]) +
      hP(`<b>div</b> et <b>mod</b> sont les deux opérations les plus utiles en algorithmique : <code>17 = 5 × 3 + 2</code>, donc 17 div 5 = 3 et 17 mod 5 = 2.`) +
      hUL(`<b>Parité :</b> n est pair si <code>n mod 2 = 0</code>.`, `<b>Dernier chiffre :</b> <code>n mod 10</code>.`, `<b>Supprimer le dernier chiffre :</b> <code>n div 10</code>.`, `<b>Conversion de durées :</b> secondes → minutes avec div 60, reste avec mod 60.`) +
      hP(`Priorités : d'abord <code>*  /  div  mod</code>, ensuite <code>+  −</code>. Les parenthèses passent avant tout.`),
      'trick', 'div يعطيك الخارج، mod يعطيك الباقي. 17 = 5×3 + 2. الباقي يستعمل برشا: للعدد الزوجي، لآخر رقم، وللوقت.'),
    B(`Comparaisons et opérateurs logiques`,
      hP(`Une <b>comparaison</b> donne un résultat de type <b>Booléen</b> (Vrai ou Faux).`) +
      hT(['Test', 'Algorithme', 'Python'], [
        ['Égal / différent', '=   ≠', '==   !='],
        ['Plus petit, plus grand', '<   >', '<   >'],
        ['Plus petit ou égal, plus grand ou égal', '≤   ≥', '<=   >='],
        ['Et, ou, non', 'et   ou   non', 'and   or   not'],
      ]) +
      hTR(['A', 'B', 'A et B', 'A ou B'], [['Vrai', 'Vrai', 'Vrai', 'Vrai'], ['Vrai', 'Faux', 'Faux', 'Vrai'], ['Faux', 'Vrai', 'Faux', 'Vrai'], ['Faux', 'Faux', 'Faux', 'Faux']]) +
      hP(`<b>et</b> demande que les deux conditions soient vraies. <b>ou</b> demande qu'au moins une soit vraie.`),
      'warn', 'انتبه: = في الخوارزمية معناها "يساوي" (مقارنة). وفي Python المقارنة تكون == والتعيين =. ما تخلطش بيناتهم.'),
    B(`Les chaînes de caractères`,
      hP(`Une <b>chaîne</b> est une suite de caractères. Chaque caractère a une position, qui commence à <b>0</b> : dans "lycée", <code>ch[0]</code> est "l".`) +
      hT(['Opération', 'Algorithme', 'Python'], [
        ['Longueur', 'long(ch)', 'len(ch)'],
        ['Caractère de position i', 'ch[i]', 'ch[i]'],
        ['Dernier caractère', 'ch[long(ch) - 1]', 'ch[len(ch) - 1]'],
        ['Morceau de d à f exclu', 'sous_chaîne(ch, d, f)', 'ch[d:f]'],
        ['Position d\'un texte (-1 si absent)', 'pos(ch2, ch)', 'ch.find(ch2)'],
        ['Coller deux chaînes', 'concat(ch1, ch2)', 'ch1 + ch2'],
        ['Majuscules', 'majus(ch)', 'ch.upper()'],
        ['Effacer de d à f exclu', 'efface(ch, d, f)', 'ch[:d] + ch[f:]'],
        ['Que des chiffres ?', 'estnum(ch)', 'ch.isdecimal()'],
      ]) +
      hD(`ch ← "informatique"
Écrire(long(ch))
Écrire(ch[0])
Écrire(sous_chaîne(ch, 2, 5))
Écrire(pos("form", ch))`, `ch = "informatique"
print(len(ch))
print(ch[0])
print(ch[2:5])
print(ch.find("form"))`) +
      hP(`Ce programme affiche 12, i, for et 2. Le dernier indice valide est <code>long(ch) - 1</code>.`),
      'trick', 'في الشاينة الترقيم يبدا من 0. الحرف الأول ch[0] والأخير ch[long(ch)-1]. sous_chaîne(ch,2,5) تاخذ من 2 حتى 4 (5 ما يدخلش).'),
    B(`Fonctions prédéfinies, caractères et conversions`,
      hT(['Algorithme', 'Python', 'Rôle', 'Exemple'], [
        ['<code>Arrondi(x)</code>', '<code>round(x)</code>', 'entier le plus proche', hEx('round(3.7)', '4')],
        ['<code>Arrondi(x, n)</code>', '<code>round(x, n)</code>', 'x arrondi à n décimales', hEx('round(1.512, 2)', '1.51')],
        ['<code>RacineCarré(x)</code>', '<code>sqrt(x)</code>', 'racine carrée (x positif) ; <code>from math import sqrt</code>', hEx('sqrt(9)', '3.0', 'from math import sqrt')],
        ['<code>Aléa(vi, vf)</code>', '<code>randint(vi, vf)</code>', 'entier au hasard dans [vi, vf] ; <code>from random import randint</code>', '<code>randint(1, 6)</code> → 1 à 6'],
        ['<code>Ent(x)</code>', '<code>int(x)</code>', 'partie entière', hEx('int(3.9)', '3')],
        ['<code>Abs(x)</code>', '<code>abs(x)</code>', 'valeur absolue', hEx('abs(-5)', '5')],
        ['<code>Ord(c)</code>', '<code>ord(c)</code>', 'code ASCII d\'un caractère', hEx('ord("A")', '65')],
        ['<code>Chr(d)</code>', '<code>chr(d)</code>', 'caractère de code d', hEx('chr(65)', '"A"')],
        ['<code>valeur(ch)</code>', '<code>int(ch)</code> / <code>float(ch)</code>', 'chaîne → nombre', hEx('float("3.2")', '3.2')],
        ['<code>convch(n)</code>', '<code>str(n)</code>', 'nombre → chaîne', hEx('str(123)', '"123"')],
      ]) +
      hUL('<b>Cas du .5</b> : Python arrondit au <b>pair</b> le plus proche : ' + hEx('round(2.5)', '2') + ' et ' + hEx('round(3.5)', '4') + '.', '<code>int(3.9)</code> <b>coupe</b> (3), <code>round(3.9)</code> <b>arrondit</b> (4).', '<code>int("3.5")</code> est une <b>erreur</b> : utiliser <code>float("3.5")</code>.', 'Une minuscule = sa majuscule + 32 : ' + hEx('ord("a")', '97') + '.'),
      'warn', 'round(2.5) يعطي 2 موش 3: في Python الأعداد اللي في النص (.5) تتدوّر للزوجي. وint() تقطع، وround() تدوّر.'),
    B(`Erreurs fréquentes`,
      hUL(`Écrire <code>=</code> au lieu de <code>←</code> pour affecter (ou <code>=</code> au lieu de <code>==</code> en Python pour comparer).`,
        `Oublier de convertir <code>input()</code> avec <code>int()</code> ou <code>float()</code>.`,
        `Calculer avant d'avoir lu les données : l'ordre des instructions compte.`,
        `Utiliser une variable qui n'a pas de valeur (non initialisée).`,
        `Confondre <code>/</code> (résultat réel) et <code>div</code> ou <code>//</code> (quotient entier).`,
        `Chercher le caractère <code>ch[long(ch)]</code> : il n'existe pas, le dernier est <code>ch[long(ch) - 1]</code>.`),
      'warn', 'أغلاط الإمتحان الكلاسيكية: = بدل ←، نسيان int()، والترقيم من 1 في الشاينة. راجع هالتلاثة قبل ما تسلّم.'),
  ],
  ex: [
    hX('Débutant', hP(`Écris un algorithme qui lit deux entiers a et b, puis affiche leur somme, leur produit et leur moyenne.`),
`Algorithme Calculs
TDO : a, b : Entier
Début
   Écrire("a = ")
   Lire(a)
   Écrire("b = ")
   Lire(b)
   Écrire("Somme = ", a + b)
   Écrire("Produit = ", a * b)
   Écrire("Moyenne = ", (a + b) / 2)   // la division / donne un réel
Fin`,
`a = int(input("a = "))
b = int(input("b = "))
print("Somme =", a + b)
print("Produit =", a * b)
print("Moyenne =", (a + b) / 2)`,
      { io: [['3\n4\n', 'Somme = 7\nProduit = 12\nMoyenne = 3.5'], ['10\n-2\n', 'Somme = 8\nProduit = -20\nMoyenne = 4.0']] }),
    hX('Débutant', hP(`Lis un nombre de secondes s et affiche-le sous la forme « h heures, m minutes, r secondes ».`),
`Algorithme Duree
TDO : s, h, m, r : Entier
Début
   Écrire("Nombre de secondes : ")
   Lire(s)
   h ← s div 3600        // 1 heure = 3600 secondes
   r ← s mod 3600        // ce qui reste après les heures
   m ← r div 60
   r ← r mod 60
   Écrire(h, " h ", m, " min ", r, " s")
Fin`,
`s = int(input("Nombre de secondes : "))
h = s // 3600        # 1 heure = 3600 secondes
r = s % 3600         # ce qui reste après les heures
m = r // 60
r = r % 60
print(h, "h", m, "min", r, "s")`,
      { io: [['3725\n', '1 h 2 min 5 s'], ['59\n', '0 h 0 min 59 s'], ['7200\n', '2 h 0 min 0 s']] }),
    hX('Maîtrise', hP(`Lis un entier n de trois chiffres. Affiche son chiffre des centaines, des dizaines, des unités, puis la somme de ses chiffres.`),
`Algorithme Chiffres
TDO : n, c, d, u : Entier
Début
   Écrire("n (3 chiffres) = ")
   Lire(n)
   c ← n div 100             // 482 div 100 = 4
   d ← (n div 10) mod 10     // 48 mod 10 = 8
   u ← n mod 10              // 482 mod 10 = 2
   Écrire("Centaines : ", c, " Dizaines : ", d, " Unités : ", u)
   Écrire("Somme des chiffres : ", c + d + u)
Fin`,
`n = int(input("n (3 chiffres) = "))
c = n // 100             # 482 // 100 = 4
d = (n // 10) % 10       # 48 % 10 = 8
u = n % 10               # 482 % 10 = 2
print("Centaines :", c, "Dizaines :", d, "Unités :", u)
print("Somme des chiffres :", c + d + u)`,
      { io: [['482\n', 'Centaines : 4 Dizaines : 8 Unités : 2\nSomme des chiffres : 14'], ['905\n', 'Centaines : 9 Dizaines : 0 Unités : 5\nSomme des chiffres : 14']] }),
    hX('Maîtrise', hP(`Lis un prénom (chaîne). Affiche sa longueur, son premier caractère, son dernier caractère, puis le prénom en majuscules.`),
`Algorithme Prenom
TDO : ch : Chaîne
Début
   Écrire("Prénom : ")
   Lire(ch)
   Écrire("Longueur : ", long(ch))
   Écrire("Premier caractère : ", ch[0])
   Écrire("Dernier caractère : ", ch[long(ch) - 1])   // indices de 0 à long - 1
   Écrire("En majuscules : ", majus(ch))
Fin`,
`ch = input("Prénom : ")
print("Longueur :", len(ch))
print("Premier caractère :", ch[0])
print("Dernier caractère :", ch[len(ch) - 1])   # indices de 0 à len - 1
print("En majuscules :", ch.upper())`,
      { io: [['sami\n', 'Longueur : 4\nPremier caractère : s\nDernier caractère : i\nEn majuscules : SAMI']] }),
  ],
  fiche: F([`Algorithme = Nom, TDO, Début … Fin`, `Types : Entier, Réel, Booléen, Caractère, Chaîne`, `Affectation : x ← expression (pas =)`, `div = quotient entier (//), mod = reste (%)`, `Comparaisons donnent un Booléen ; et, ou, non`, `Chaînes : indices de 0 à long(ch) - 1`, `Python : input() renvoie un texte, convertir avec int() ou float()`], `n = (n div d) × d + (n mod d)`, [`= au lieu de ←`, `Oublier int() ou float() sur input()`, `Échanger deux variables sans variable auxiliaire`, `Indice ch[long(ch)] hors limites`]),
});

Z('info-controle', {
  title: 'Si, Sinon et Selon', min: 35,
  blocks: [
    B(`Pourquoi décider ?`,
      hP(`Jusqu'ici, un algorithme exécute toutes ses instructions, l'une après l'autre. Mais souvent il faut <b>choisir</b> : afficher « Admis » seulement si la moyenne est au moins 10, ou résoudre une équation différemment selon son discriminant.`,
        `Une <b>structure conditionnelle</b> exécute un traitement seulement si une <b>condition</b> est vraie. Une condition est une expression qui vaut Vrai ou Faux (voir les comparaisons du chapitre précédent).`),
      'idea', 'الشرط كيما مفترق طرق: كان الشرط صحيح تمشي في طريق، كان غالط تمشي في طريق آخر. الكمبيوتر يختار وحدو.'),
    B(`La condition simple : Si … alors`,
      hP(`Le traitement s'exécute si la condition est vraie. Sinon, on passe à l'instruction suivante.`) +
      hD(`Si (moy >= 10) alors
   Écrire("Admis")
Fin Si`, `if moy >= 10:
    print("Admis")`) +
      hP(`En Python, le <b>deux-points</b> et le <b>décalage</b> (4 espaces) remplacent « alors » et « Fin Si ». Tout ce qui est décalé fait partie du <code>if</code>.`),
      'warn', 'في Python الفراغات في بداية السطر هي اللي تحدّد شنوة داخل الشرط. كان تغلط في الفراغات، البرنامج يتصرف غالط.'),
    B(`Si … alors … Sinon`,
      hP(`Quand il y a <b>deux</b> cas exclusifs, on ajoute <b>Sinon</b> : un des deux traitements s'exécute, jamais les deux.`) +
      hD(`Si (n mod 2 = 0) alors
   Écrire("pair")
Sinon
   Écrire("impair")
Fin Si`, `if n % 2 == 0:
    print("pair")
else:
    print("impair")`),
      'trick', 'قاعدة|: كان عندك حالتين برك (زوجي/فردي، ناجح/راسب) استعمل Sinon. ما تعملش جوج Si منفصلين، يخطيك Sinon.'),
    B(`Conditions composées : et, ou, non`,
      hP(`On combine plusieurs conditions : <b>et</b> (toutes vraies), <b>ou</b> (au moins une vraie), <b>non</b> (inverse).`) +
      hD(`Si (note >= 0) et (note <= 20) alors
   Écrire("note valide")
Sinon
   Écrire("note invalide")
Fin Si`, `if note >= 0 and note <= 20:
    print("note valide")
else:
    print("note invalide")`) +
      hP(`En algorithmique, on écrit deux conditions reliées par et : on n'écrit pas <code>0 ≤ note ≤ 20</code>. Python accepte aussi <code>0 &lt;= note &lt;= 20</code>.`),
      'warn', 'et معناها الشروط الكل لازم صحاح. ou يكفي واحد. مثال: "خارج المجال" = (note < 0) ou (note > 20)، موش et.'),
    B(`Plusieurs cas : Sinon Si`,
      hP(`Quand il y a plus de deux cas, on enchaîne les tests : le premier test vrai est exécuté, et les suivants sont ignorés.`) +
      hD(`Si (n > 0) alors
   Écrire("positif")
Sinon Si (n < 0) alors
   Écrire("négatif")
Sinon
   Écrire("nul")
Fin Si`, `if n > 0:
    print("positif")
elif n < 0:
    print("négatif")
else:
    print("nul")`) +
      hP(`Le dernier <b>Sinon</b> couvre tous les cas restants. Il faut ordonner les tests avec soin : pour les mentions d'un bulletin, on teste du plus petit seuil au plus grand.`),
      'trick', 'الترتيب يهمّ: الشرط الأول اللي يصحّ يربح والباقي يتخطّى. رتّب الشروط من الأصغر للأكبر ولا العكس، بلا تداخل.'),
    B(`Choix multiple : Selon`,
      hP(`Quand on compare <b>une même variable</b> (le <b>sélecteur</b>) à plusieurs valeurs, <b>Selon</b> est plus lisible qu'une longue suite de Sinon Si. Le sélecteur doit être de type <b>scalaire</b> (entier, caractère, booléen). En Python, on utilise <code>if / elif</code>, ou <code>match</code> (depuis Python 3.10) où le <code>Sinon</code> devient <code>case _</code>.`) +
      hD(`Selon jour
   1 : Écrire("Lundi")
   2 : Écrire("Mardi")
   3 ou 4 : Écrire("Milieu de semaine")
   5 ≤ jour ≤ 7 : Écrire("Fin de semaine")
   Sinon Écrire("Autre jour")
Fin Selon`, `match jour:
    case 1:
        print("Lundi")
    case 2:
        print("Mardi")
    case 3 | 4:
        print("Milieu de semaine")
    case _ if 5 <= jour <= 7:
        print("Fin de semaine")
    case _:
        print("Autre jour")`, ['Algorithme', 'Python (match)']) +
      hD(`Selon c
   "e" ou "E" : Écrire("Été")
   "h" ou "H" : Écrire("Hiver")
   Sinon Écrire("Autre")
Fin Selon`, `if c == "e" or c == "E":
    print("Été")
elif c == "h" or c == "H":
    print("Hiver")
else:
    print("Autre")`, ['Algorithme', 'Python (if / elif)']),
      'idea', 'Selon كيما قائمة اختيارات: تبعث قيمة (الsélecteur) وهو يلقى الحالة المناسبة. Sinon للحالات اللي ما فماش لها قيمة. وفي Python الSinon يولي case _.'),
    B(`Exemple pas à pas : le plus grand de trois nombres`,
      hP(`On suppose que le premier nombre est le plus grand, puis on le compare aux autres : on remplace <b>m</b> dès qu'on trouve mieux.`) +
      hD(`m ← a
Si (b > m) alors
   m ← b
Fin Si
Si (c > m) alors
   m ← c
Fin Si
Écrire(m)`, `m = a
if b > m:
    m = b
if c > m:
    m = c
print(m)`) +
      hP(`Avec a = 4, b = 9, c = 7 :`) +
      hTR(['Étape', 'Test', 'Résultat', 'm'], [['m ← a', '', '', '4'], ['b > m ?', '9 > 4', 'Vrai : m ← b', '9'], ['c > m ?', '7 > 9', 'Faux : rien', '9']]),
      'trick', 'طريقة المتصدّر: نفرض الأول هو الأكبر، وكل ما نلقى واحد أكبر منو نبدّلو. نفس الفكرة تخدم لأي عدد من القيم.'),
    B(`Erreurs fréquentes`,
      hUL(`<b>= au lieu de ==</b> en Python pour comparer (<code>if n = 0</code> est une erreur de syntaxe).`, `Oublier le <b>:</b> en fin de ligne ou mal <b>décaler</b> les instructions en Python.`, `Oublier <b>Fin Si</b> en algorithmique.`, `Écrire deux <b>Si</b> successifs au lieu de <b>Sinon</b> : les deux s'exécutent peut-être.`, `Mal ordonner les tests dans une suite de Sinon Si, ce qui rend certains cas inatteignables.`, `Oublier un cas : que se passe-t-il si le nombre vaut exactement la limite (10, 12, 14…) ?`),
      'warn', 'قبل ما تسلّم اختبر برنامجك بالقيم الحدّيّة: 0، 10، 20. هنا توقّع أغلب الأغلاط.'),
  ],
  ex: [
    hX('Débutant', hP(`Lis un entier n. Affiche « positif », « négatif » ou « nul ».`),
`Algorithme Signe
TDO : n : Entier
Début
   Écrire("n = ")
   Lire(n)
   Si (n > 0) alors
      Écrire("positif")
   Sinon Si (n < 0) alors
      Écrire("négatif")
   Sinon
      Écrire("nul")
   Fin Si
Fin`,
`n = int(input("n = "))
if n > 0:
    print("positif")
elif n < 0:
    print("négatif")
else:
    print("nul")`,
      { io: [['5\n', 'positif'], ['-3\n', 'négatif'], ['0\n', 'nul']] }),
    hX('Débutant', hP(`Lis un entier n. Dis s'il est pair ou impair, puis s'il est un multiple de 3.`),
`Algorithme Parite
TDO : n : Entier
Début
   Écrire("n = ")
   Lire(n)
   Si (n mod 2 = 0) alors
      Écrire("pair")
   Sinon
      Écrire("impair")
   Fin Si
   Si (n mod 3 = 0) alors
      Écrire("multiple de 3")
   Sinon
      Écrire("pas multiple de 3")
   Fin Si
Fin`,
`n = int(input("n = "))
if n % 2 == 0:
    print("pair")
else:
    print("impair")
if n % 3 == 0:
    print("multiple de 3")
else:
    print("pas multiple de 3")`,
      { io: [['12\n', 'pair\nmultiple de 3'], ['7\n', 'impair\npas multiple de 3']] }),
    hX('Maîtrise', hP(`Lis trois entiers a, b, c (avec a ≠ 0). Résous l'équation ax² + bx + c = 0 : affiche les solutions réelles, ou dis qu'il n'y en a pas.`),
`Algorithme Equation
TDO : a, b, c, delta : Entier ; x1, x2 : Réel
Début
   Écrire("a, b, c = ")
   Lire(a)
   Lire(b)
   Lire(c)
   delta ← b * b - 4 * a * c
   Si (delta > 0) alors
      x1 ← (-b - racine_carree(delta)) / (2 * a)
      x2 ← (-b + racine_carree(delta)) / (2 * a)
      Écrire("Deux solutions : ", x1, " et ", x2)
   Sinon Si (delta = 0) alors
      x1 ← -b / (2 * a)
      Écrire("Une solution double : ", x1)
   Sinon
      Écrire("Pas de solution réelle")
   Fin Si
Fin`,
`import math

a = int(input())
b = int(input())
c = int(input())
delta = b * b - 4 * a * c
if delta > 0:
    x1 = (-b - math.sqrt(delta)) / (2 * a)
    x2 = (-b + math.sqrt(delta)) / (2 * a)
    print("Deux solutions :", x1, "et", x2)
elif delta == 0:
    x1 = -b / (2 * a)
    print("Une solution double :", x1)
else:
    print("Pas de solution réelle")`,
      { io: [['1\n-5\n6\n', 'Deux solutions : 2.0 et 3.0'], ['1\n-2\n1\n', 'Une solution double : 1.0'], ['1\n0\n1\n', 'Pas de solution réelle']] }),
    hX('Maîtrise', hP(`Lis la moyenne d'un élève (réel). Si elle n'est pas entre 0 et 20, affiche « Moyenne invalide ». Sinon affiche sa mention : moins de 10 « Refusé », de 10 à 12 exclu « Passable », de 12 à 14 exclu « Assez bien », de 14 à 16 exclu « Bien », 16 et plus « Très bien ».`),
`Algorithme Mention
TDO : moy : Réel
Début
   Écrire("Moyenne : ")
   Lire(moy)
   Si (moy < 0) ou (moy > 20) alors
      Écrire("Moyenne invalide")
   Sinon Si (moy < 10) alors
      Écrire("Refusé")
   Sinon Si (moy < 12) alors
      Écrire("Passable")
   Sinon Si (moy < 14) alors
      Écrire("Assez bien")
   Sinon Si (moy < 16) alors
      Écrire("Bien")
   Sinon
      Écrire("Très bien")
   Fin Si
Fin`,
`moy = float(input("Moyenne : "))
if moy < 0 or moy > 20:
    print("Moyenne invalide")
elif moy < 10:
    print("Refusé")
elif moy < 12:
    print("Passable")
elif moy < 14:
    print("Assez bien")
elif moy < 16:
    print("Bien")
else:
    print("Très bien")`,
      { io: [['8\n', 'Refusé'], ['10\n', 'Passable'], ['13.5\n', 'Assez bien'], ['15.99\n', 'Bien'], ['16\n', 'Très bien'], ['25\n', 'Moyenne invalide'], ['-1\n', 'Moyenne invalide']] }),
  ],
  fiche: F([`Si (condition) alors … Fin Si`, `Si … alors … Sinon … Fin Si : deux cas exclusifs`, `Sinon Si pour plus de deux cas (le premier test vrai gagne)`, `et : toutes vraies ; ou : au moins une ; non : inverse`, `Selon : une variable comparée à plusieurs valeurs`, `Python : if / elif / else, deux-points et indentation`, `Tester les valeurs limites (0, 10, 20…)`], `if cond: … elif cond: … else: …`, [`= au lieu de == en Python`, `Oublier Fin Si ou les deux-points`, `Deux Si successifs au lieu de Sinon`, `Mal ordonner les Sinon Si`]),
});

Z('info-pour', {
  title: 'La boucle Pour', min: 35,
  blocks: [
    B(`Pourquoi répéter ?`,
      hP(`Pour afficher les nombres de 1 à 100, on ne va pas écrire 100 instructions ! Une <b>boucle</b> répète un groupe d'instructions. La boucle <b>Pour</b> s'utilise quand on connaît à l'avance le <b>nombre de répétitions</b>.`) +
      hD(`Écrire(1)
Écrire(2)
Écrire(3)
Écrire(4)
Écrire(5)`, `print(1)
print(2)
print(3)
print(4)
print(5)`, ['Sans boucle (fastidieux)', 'Sans boucle (fastidieux)']) +
      hD(`Pour i de 1 à 5 faire
   Écrire(i)
Fin Pour`, `for i in range(1, 6):
    print(i)`, ['Avec la boucle Pour', 'Avec for']),
      'idea', 'الboucle Pour كيما كي تقول للكمبيوتر: "عاود هالخدمة 5 مرات". وi هو العدّاد اللي يحسب في أي دورة نحنا.'),
    B(`La syntaxe`,
      hP(`<code>Pour i de début à fin faire</code> : la variable <b>i</b> (le compteur) prend successivement toutes les valeurs entières de <b>début</b> à <b>fin</b>, et le traitement est exécuté une fois pour chaque valeur.`) +
      hUL(`Le compteur est modifié <b>automatiquement</b> : on ne l'incrémente pas soi-même, et on ne le modifie pas dans la boucle.`, `Le nombre de tours est <b>fin − début + 1</b>.`, `Si fin &lt; début, la boucle ne s'exécute jamais.`) +
      hP(`<b>En Python</b>, <code>range(début, fin + 1)</code> s'arrête <b>avant</b> la deuxième valeur : pour aller jusqu'à n inclus, on écrit <code>range(1, n + 1)</code>. Avec un seul argument, <code>range(n)</code> donne 0, 1, …, n − 1.`),
      'warn', 'انتبه: range(1, 6) يعطيك 1،2،3،4،5. الرقم الأخير ما يدخلش. هذا علاش نكتبو n+1 باش يوصل لـ n.'),
    B(`Les accumulateurs : somme, produit, compteur`,
      hP(`Dans une boucle, on <b>accumule</b> un résultat dans une variable qu'il faut <b>initialiser avant</b> la boucle :`) +
      hT(['But', 'Initialisation', 'Dans la boucle'], [['Somme', 's ← 0', 's ← s + i'], ['Produit', 'p ← 1', 'p ← p * i'], ['Compteur', 'c ← 0', 'c ← c + 1']]) +
      hD(`s ← 0
Pour i de 1 à n faire
   s ← s + i
Fin Pour
Écrire(s)`, `s = 0
for i in range(1, n + 1):
    s = s + i
print(s)`) +
      hP(`<b>Pourquoi 0 pour une somme et 1 pour un produit ?</b> Parce que ce sont les éléments neutres : 0 + x = x et 1 × x = x.`),
      'trick', 'قاعدة ذهبية|: في الجمع نبداو بـ 0، وفي الضرب بـ 1. كان بدّلتهم النتيجة تتخرب. الـ initialisation تتعمل قبل الboucle.'),
    B(`Compter avec une condition`,
      hP(`On peut mettre un <b>Si</b> dans la boucle pour ne traiter que certaines valeurs. Exemple : compter les nombres pairs entre 1 et n.`) +
      hD(`c ← 0
Pour i de 1 à n faire
   Si (i mod 2 = 0) alors
      c ← c + 1
   Fin Si
Fin Pour
Écrire(c)`, `c = 0
for i in range(1, n + 1):
    if i % 2 == 0:
        c = c + 1
print(c)`) +
      hP(`Même structure pour trouver un maximum, une somme conditionnelle, ou vérifier une propriété pour chaque valeur.`),
      'idea', 'الboucle تتفرّج على كل القيم، والشرط Si يختار اللي يهمّنا. الكل يخدم مع بعضو.'),
    B(`Parcourir à l'envers ou avec un pas`,
      hP(`Par défaut le compteur avance de 1 en 1. On peut choisir un autre <b>pas</b> avec le mot <code>Pas</code> : positif pour monter, <b>négatif pour descendre</b>.`) +
      hD(`Pour i de Début à Fin Pas = p faire
   Traitement
Fin Pour

Pour i de 5 à 1 Pas = -1 faire
   Écrire(i)
Fin Pour

Pour i de 0 à 20 Pas = 5 faire
   Écrire(i)
Fin Pour`, `for i in range(Début, Fin + 1, p):
    Traitement

for i in range(5, 0, -1):
    print(i)               # 5 4 3 2 1

for i in range(0, 21, 5):
    print(i)               # 0 5 10 15 20`) +
      hT(['Algorithme', 'Python', 'Valeurs prises par i'], [
        ['<code>Pour i de 1 à 5</code>', '<code>range(1, 6)</code>', '1 2 3 4 5'],
        ['<code>Pour i de 0 à n-1</code>', '<code>range(n)</code>', '0 1 … n-1'],
        ['<code>Pour i de 1 à 10 Pas = 3</code>', '<code>range(1, 11, 3)</code>', '1 4 7 10'],
        ['<code>Pour i de 5 à 1 Pas = -1</code>', '<code>range(5, 0, -1)</code>', '5 4 3 2 1'],
        ['<code>Pour i de 10 à 1 Pas = -3</code>', '<code>range(10, 0, -3)</code>', '10 7 4 1'],
      ]) +
      hP(`Avec un <b>pas négatif</b>, la valeur finale de <code>range</code> est <code>Fin - 1</code> (et non <code>Fin + 1</code>). En algorithmique, <code>Fin</code> est toujours incluse. On ne modifie pas le compteur dans la boucle.`),
      'trick', 'Pas = -1 باش تنزل، و Pas = 5 باش تقفز بخمسة. في Python: range(départ, arrêt, pas) والرقم الأخير (arrêt) ما يدخلش.'),
    B(`Exemple pas à pas : la factorielle`,
      hP(`n! = 1 × 2 × … × n. On initialise le produit à 1 puis on multiplie par chaque i. Trace pour n = 5 :`) +
      hD(`f ← 1
Pour i de 2 à n faire
   f ← f * i
Fin Pour
Écrire(f)`, `f = 1
for i in range(2, n + 1):
    f = f * i
print(f)`) +
      hTR(['i', '2', '3', '4', '5'], [['f après le tour', '2', '6', '24', '120']]) +
      hP(`Pour n = 0 ou n = 1, la boucle ne s'exécute pas et f reste égal à 1, ce qui est bien la valeur de 0! et 1!.`),
      'warn', 'الtrace هي أحسن طريقة تتأكد بيها: ارسم جدول وكل دورة ثبّت قيمة المتغيرات. كان طلعت قيمة غالطة تعرف وين الغلطة.'),
    B(`Erreurs fréquentes`,
      hUL(`Oublier d'<b>initialiser</b> la somme (ou l'initialiser à 1) ou le produit (à 0).`, `Se tromper d'une unité sur les bornes : <code>range(1, n)</code> s'arrête à n − 1.`, `<b>Modifier le compteur</b> i à l'intérieur de la boucle.`, `Mettre l'initialisation <b>dans</b> la boucle : elle serait refaite à chaque tour.`, `Afficher le résultat à l'intérieur de la boucle au lieu d'après.`),
      'warn', 'مهم برشا: initialisation قبل الboucle والـ Écrire(résultat) بعدها. كان دخّلتهم الجوج داخل، تتعاود كل دورة.'),
  ],
  ex: [
    hX('Débutant', hP(`Lis un entier n et affiche sa table de multiplication de 1 à 10.`),
`Algorithme Table
TDO : n, i : Entier
Début
   Écrire("n = ")
   Lire(n)
   Pour i de 1 à 10 faire
      Écrire(n, " x ", i, " = ", n * i)
   Fin Pour
Fin`,
`n = int(input("n = "))
for i in range(1, 11):
    print(n, "x", i, "=", n * i)`,
      { io: [['7\n', '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70']] }),
    hX('Débutant', hP(`Lis un entier n puis n notes. Affiche leur somme et leur moyenne.`),
`Algorithme Moyenne
TDO : n, i : Entier ; note, s : Réel
Début
   Écrire("n = ")
   Lire(n)
   s ← 0
   Pour i de 1 à n faire
      Écrire("Note : ")
      Lire(note)
      s ← s + note
   Fin Pour
   Écrire("Somme = ", s)
   Écrire("Moyenne = ", s / n)
Fin`,
`n = int(input("n = "))
s = 0
for i in range(n):
    note = float(input("Note : "))
    s = s + note
print("Somme =", s)
print("Moyenne =", s / n)`,
      { io: [['3\n12\n15\n9\n', 'Somme = 36.0\nMoyenne = 12.0']] }),
    hX('Maîtrise', hP(`Lis un entier x et un entier n ≥ 0. Calcule n! (factorielle) et x<sup>n</sup> (x puissance n) <b>sans</b> utiliser l'opérateur de puissance.`),
`Algorithme FactPuiss
TDO : x, n, i, f, p : Entier
Début
   Écrire("x = ")
   Lire(x)
   Écrire("n = ")
   Lire(n)
   f ← 1
   p ← 1
   Pour i de 1 à n faire
      f ← f * i        // produit : on part de 1
      p ← p * x
   Fin Pour
   Écrire("Factorielle : ", f)
   Écrire("Puissance : ", p)
Fin`,
`x = int(input("x = "))
n = int(input("n = "))
f = 1
p = 1
for i in range(1, n + 1):
    f = f * i        # produit : on part de 1
    p = p * x
print("Factorielle :", f)
print("Puissance :", p)`,
      { io: [['2\n5\n', 'Factorielle : 120\nPuissance : 32'], ['3\n0\n', 'Factorielle : 1\nPuissance : 1'], ['5\n3\n', 'Factorielle : 6\nPuissance : 125']] }),
    hX('Maîtrise', hP(`Lis un entier n ≥ 1. Affiche tous ses diviseurs, leur nombre, puis dis si n est premier (un nombre premier a exactement deux diviseurs : 1 et lui-même).`),
`Algorithme Diviseurs
TDO : n, i, nb : Entier
Début
   Écrire("n = ")
   Lire(n)
   nb ← 0
   Pour i de 1 à n faire
      Si (n mod i = 0) alors
         Écrire(i)
         nb ← nb + 1
      Fin Si
   Fin Pour
   Écrire("Nombre de diviseurs : ", nb)
   Si (nb = 2) alors
      Écrire("premier")
   Sinon
      Écrire("non premier")
   Fin Si
Fin`,
`n = int(input("n = "))
nb = 0
for i in range(1, n + 1):
    if n % i == 0:
        print(i, end=" ")
        nb = nb + 1
print()
print("Nombre de diviseurs :", nb)
if nb == 2:
    print("premier")
else:
    print("non premier")`,
      { io: [['12\n', '1 2 3 4 6 12\nNombre de diviseurs : 6\nnon premier'], ['7\n', '1 7\nNombre de diviseurs : 2\npremier'], ['1\n', '1\nNombre de diviseurs : 1\nnon premier']] }),
  ],
  fiche: F([`Pour i de d à f faire … Fin Pour : nombre de tours connu`, `Nombre de tours = f − d + 1`, `Python : for i in range(d, f + 1)`, `Somme : s ← 0 puis s ← s + i`, `Produit : p ← 1 puis p ← p * i`, `Compteur : c ← 0 puis c ← c + 1 (avec Si)`, `Ne jamais modifier le compteur dans la boucle`], `range(d, f + 1) va de d à f`, [`Initialiser la somme à 1 ou le produit à 0`, `range(1, n) qui s'arrête à n − 1`, `Initialisation placée dans la boucle`, `Modifier i dans la boucle`]),
});

Z('info-tableaux', {
  title: 'Déclarer, remplir et parcourir un tableau', min: 40,
  blocks: [
    B(`Pourquoi un tableau ?`,
      hP(`Pour stocker les notes de 30 élèves, il faudrait 30 variables <code>note1, note2, …</code> : impossible à écrire et à parcourir ! Un <b>tableau</b> regroupe plusieurs valeurs <b>du même type</b> sous un seul nom, chacune dans une case numérotée.`),
      'idea', 'تصوّر صف كراسي في القاعة: كل كرسي عندو نمرة وفيه قيمة. الصف الكل إسمو T، والنمرة هي الindice.'),
    B(`Déclaration et indices`,
      hP(`On déclare un tableau dans le TDO avec sa <b>taille</b> et le <b>type</b> de ses éléments. Une case s'écrit <code>T[i]</code>, où <b>i</b> est l'<b>indice</b>.`,
        `Les indices commencent à <b>0</b> : un tableau de n cases a pour indices <b>0, 1, …, n − 1</b>.`) +
      hD(`TDO :
   T : Tableau de 5 Entier

T[0] ← 12
T[1] ← 7
T[4] ← 19`, `T = [0] * 5       # 5 cases initialisées à 0

T[0] = 12
T[1] = 7
T[4] = 19`) +
      hTR(['Indice', '0', '1', '2', '3', '4'], [['Valeur', '12', '7', '31', '4', '19']]),
      'warn', 'انتبه! الترقيم يبدا من 0. تابلو من 5 كاسات: الكاسات من T[0] حتى T[4]. T[5] ما موجودة، وتعطيك غلطة (index out of range).'),
    B(`Remplir et afficher un tableau`,
      hP(`On utilise une boucle <b>Pour</b> : l'indice i parcourt toutes les cases de 0 à n − 1.`) +
      hD(`Pour i de 0 à n - 1 faire
   Écrire("T[", i, "] = ")
   Lire(T[i])
Fin Pour

Pour i de 0 à n - 1 faire
   Écrire(T[i])
Fin Pour`, `T = []
for i in range(n):
    T.append(int(input("T[" + str(i) + "] = ")))

for i in range(n):
    print(T[i])`) +
      hP(`En Python, <code>T = []</code> crée une liste vide et <code>append</code> ajoute une valeur à la fin. On peut aussi afficher sur une ligne avec <code>print(T[i], end=" ")</code>.`),
      'trick', 'نفس الboucle تخدم للملء وللعرض. الفرق في الداخل: Lire(T[i]) للملء، Écrire(T[i]) للعرض. وكل مرة من 0 حتى n-1.'),
    B(`Les parcours classiques`,
      hP(`Presque tous les exercices sur les tableaux reprennent ces quatre parcours.`) +
      hD(`s ← 0
Pour i de 0 à n - 1 faire
   s ← s + T[i]
Fin Pour
moy ← s / n

max ← T[0]
Pour i de 1 à n - 1 faire
   Si (T[i] > max) alors
      max ← T[i]
   Fin Si
Fin Pour

c ← 0
Pour i de 0 à n - 1 faire
   Si (T[i] > 10) alors
      c ← c + 1
   Fin Si
Fin Pour`, `s = 0
for i in range(n):
    s = s + T[i]
moy = s / n

mx = T[0]
for i in range(1, n):
    if T[i] > mx:
        mx = T[i]

c = 0
for i in range(n):
    if T[i] > 10:
        c = c + 1`, ['Somme, moyenne, maximum, comptage', 'Python']),
      'trick', 'الmax نبداو بـ T[0] (أول قيمة) موش بـ 0. كان كل القيم سالبة وبدّينا بـ 0، النتيجة تكون غالطة.'),
    B(`Exemple pas à pas : le maximum`,
      hP(`Pour T = [12, 7, 31, 4, 19] : on part de max = T[0] = 12, puis on compare chaque case suivante.`) +
      hTR(['i', 'T[i]', 'T[i] > max ?', 'max'], [['0', '12', 'départ', '12'], ['1', '7', 'Non', '12'], ['2', '31', 'Oui', '31'], ['3', '4', 'Non', '31'], ['4', '19', 'Non', '31']]) +
      hP(`Pour connaître aussi la <b>position</b> du maximum, on mémorise l'indice <code>p</code> au lieu de la valeur : <code>p ← 0</code>, puis <code>Si (T[i] &gt; T[p]) alors p ← i</code>. La valeur est alors <code>T[p]</code>.`),
      'idea', 'كان تحب تعرف وين الأكبر، احفظ الposition p موش القيمة. القيمة تلقاها دايما بـ T[p].'),
    B(`Tableaux de chaînes et modification`,
      hP(`Un tableau peut contenir des chaînes. On peut aussi <b>modifier</b> une case en lui affectant une nouvelle valeur.`) +
      hD(`TDO :
   noms : Tableau de 3 Chaîne
noms[0] ← "Aya"
noms[1] ← "Sami"
noms[2] ← "Nour"
noms[1] ← "Karim"     // modification
Pour i de 0 à 2 faire
   Écrire(noms[i])
Fin Pour`, `noms = ["Aya", "Sami", "Nour"]
noms[1] = "Karim"     # modification
for i in range(3):
    print(noms[i])

# en Python, on peut aussi parcourir directement les valeurs
for nom in noms:
    print(nom)`),
      'trick', 'for nom in noms في Python تعطيك القيم مباشرة بلا indice. أما في الخوارزمية فنستعمل دايما T[i].'),
    B(`Erreurs fréquentes`,
      hUL(`<b>Indice hors limites</b> : <code>T[n]</code> n'existe pas, le dernier est <code>T[n - 1]</code>.`, `Initialiser le maximum à <b>0</b> au lieu de <code>T[0]</code> (faux si toutes les valeurs sont négatives).`, `Diviser par n dans la boucle au lieu d'après.`, `Utiliser <code>T = []</code> puis écrire <code>T[0] = 5</code> : la liste est vide, il faut <code>append</code>.`, `Parcourir de 1 à n au lieu de 0 à n − 1 (on saute T[0] et on dépasse la fin).`),
      'warn', 'الغلطة الأولى في التابلوات: dépasser الحدود. كل مرة تكتب T[i] اسأل روحك: i بين 0 و n-1؟'),
  ],
  ex: [
    hX('Débutant', hP(`Remplis un tableau de 5 notes entières. Affiche les notes sur une ligne, puis leur moyenne.`),
`Algorithme Notes
TDO : T : Tableau de 5 Entier ; i, s : Entier
Début
   s ← 0
   Pour i de 0 à 4 faire
      Écrire("Note ", i, " : ")
      Lire(T[i])
      s ← s + T[i]
   Fin Pour
   Écrire("Notes :")
   Pour i de 0 à 4 faire
      Écrire(T[i], " ")
   Fin Pour
   Écrire("Moyenne = ", s / 5)
Fin`,
`T = []
s = 0
for i in range(5):
    T.append(int(input("Note " + str(i) + " : ")))
    s = s + T[i]
print("Notes :", end=" ")
for i in range(5):
    print(T[i], end=" ")
print()
print("Moyenne =", s / 5)`,
      { io: [['12\n15\n9\n18\n11\n', 'Notes : 12 15 9 18 11\nMoyenne = 13.0']] }),
    hX('Débutant', hP(`Lis n entiers dans un tableau. Affiche le maximum et l'indice de sa première apparition.`),
`Algorithme Maximum
TDO : T : Tableau de 50 Entier ; n, i, p : Entier
Début
   Écrire("n = ")
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
   p ← 0                       // on mémorise la POSITION du maximum
   Pour i de 1 à n - 1 faire
      Si (T[i] > T[p]) alors
         p ← i
      Fin Si
   Fin Pour
   Écrire("Maximum : ", T[p], " à l'indice ", p)
Fin`,
`n = int(input("n = "))
T = []
for i in range(n):
    T.append(int(input()))
p = 0                          # on mémorise la POSITION du maximum
for i in range(1, n):
    if T[i] > T[p]:
        p = i
print("Maximum :", T[p], "à l'indice", p)`,
      { io: [['5\n12\n7\n31\n4\n19\n', "Maximum : 31 à l'indice 2"], ['3\n-5\n-2\n-9\n', "Maximum : -2 à l'indice 1"], ['4\n8\n8\n3\n8\n', "Maximum : 8 à l'indice 0"]] }),
    hX('Maîtrise', hP(`Lis n entiers dans un tableau T, puis <b>inverse</b> son contenu sans utiliser de deuxième tableau (le premier échange avec le dernier, le deuxième avec l'avant-dernier, etc.). Affiche le résultat.`),
`Algorithme Inverser
TDO : T : Tableau de 50 Entier ; n, i, aux : Entier
Début
   Écrire("n = ")
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
   Pour i de 0 à (n div 2) - 1 faire     // on s'arrête au milieu
      aux ← T[i]
      T[i] ← T[n - 1 - i]
      T[n - 1 - i] ← aux
   Fin Pour
   Pour i de 0 à n - 1 faire
      Écrire(T[i], " ")
   Fin Pour
Fin`,
`n = int(input("n = "))
T = []
for i in range(n):
    T.append(int(input()))
for i in range(n // 2):               # on s'arrête au milieu
    aux = T[i]
    T[i] = T[n - 1 - i]
    T[n - 1 - i] = aux
for i in range(n):
    print(T[i], end=" ")
print()`,
      { io: [['5\n1\n2\n3\n4\n5\n', '5 4 3 2 1'], ['4\n10\n20\n30\n40\n', '40 30 20 10'], ['1\n9\n', '9']] }),
    hX('Maîtrise', hP(`Lis n entiers dans un tableau. Dis si le tableau est <b>symétrique</b> (il se lit pareil de gauche à droite et de droite à gauche), par exemple [1, 2, 3, 2, 1].`),
`Algorithme Symetrique
TDO : T : Tableau de 50 Entier ; n, i : Entier ; sym : Booléen
Début
   Écrire("n = ")
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
   sym ← Vrai
   Pour i de 0 à (n div 2) - 1 faire
      Si (T[i] ≠ T[n - 1 - i]) alors
         sym ← Faux
      Fin Si
   Fin Pour
   Si (sym) alors
      Écrire("symétrique")
   Sinon
      Écrire("non symétrique")
   Fin Si
Fin`,
`n = int(input("n = "))
T = []
for i in range(n):
    T.append(int(input()))
sym = True
for i in range(n // 2):
    if T[i] != T[n - 1 - i]:
        sym = False
if sym:
    print("symétrique")
else:
    print("non symétrique")`,
      { io: [['5\n1\n2\n3\n2\n1\n', 'symétrique'], ['3\n1\n2\n3\n', 'non symétrique'], ['4\n7\n8\n8\n7\n', 'symétrique'], ['1\n5\n', 'symétrique']] }),
  ],
  fiche: F([`Tableau : plusieurs valeurs du même type sous un seul nom`, `Déclaration : T : Tableau de n Entier ; Python : T = [0] * n`, `Indices de 0 à n − 1`, `Remplir / afficher : Pour i de 0 à n − 1`, `Somme : s ← 0 ; maximum : partir de T[0]`, `Position du maximum : mémoriser l'indice p`, `Python : T.append(valeur) ajoute à la fin d'une liste`], `T[i], 0 ≤ i ≤ n − 1`, [`T[n] n'existe pas (indice hors limites)`, `Max initialisé à 0 au lieu de T[0]`, `Parcourir de 1 à n`, `Écrire T[0] = … sur une liste vide`]),
});

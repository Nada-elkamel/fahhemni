Z('info-tant-que', {
  title: 'Tant que et Répéter', min: 40,
  blocks: [
    B(`Quand le nombre de tours est inconnu`,
      hP(`La boucle <b>Pour</b> convient quand on sait combien de fois répéter. Mais parfois on répète <b>jusqu'à ce qu'un événement arrive</b> : l'utilisateur tape une valeur correcte, un nombre est devenu nul, une somme dépasse un seuil. Le nombre de tours dépend alors des données.`,
        `Deux boucles « à condition d'arrêt » existent : <b>Tant que</b> (on teste avant) et <b>Répéter … Jusqu'à</b> (on teste après).`),
      'idea', 'Pour: عدد الدورات معروف من القبل. Tant que / Répéter: ما نعرفوش قدّاش من دورة، نكمّلو حتى يصير شيء معيّن.'),
    B(`La boucle Tant que`,
      hP(`<code>Tant que (condition) faire</code> : on teste la condition <b>avant</b> chaque tour. Si elle est vraie, on exécute le traitement puis on recommence. Si elle est fausse dès le début, le traitement ne s'exécute <b>jamais</b>.`) +
      hD(`Lire(n)
Tant que (n <= 0) faire
   Écrire("n doit être positif")
   Lire(n)
Fin Tant que`, `n = int(input("n = "))
while n <= 0:
    print("n doit être positif")
    n = int(input("n = "))`) +
      hP(`On lit <b>avant</b> la boucle pour que la condition ait un sens, puis on relit <b>dans</b> la boucle pour que la condition puisse changer.`),
      'warn', 'خطر الboucle infinie: لازم داخل الboucle شي يبدّل قيمة الشرط، وإلا يبقى صحيح للأبد والبرنامج ما يوقفش.'),
    B(`La boucle Répéter … Jusqu'à`,
      hP(`<code>Répéter … Jusqu'à (condition)</code> : le traitement s'exécute <b>au moins une fois</b>, puis on teste la condition d'<b>arrêt</b>. La boucle s'arrête quand la condition devient <b>vraie</b> (c'est l'inverse de Tant que).`) +
      hD(`Répéter
   Écrire("Note entre 0 et 20 : ")
   Lire(note)
Jusqu'à (note >= 0) et (note <= 20)`, `note = int(input("Note entre 0 et 20 : "))
while not (note >= 0 and note <= 20):
    note = int(input("Note entre 0 et 20 : "))`) +
      hP(`Python n'a pas de <code>Répéter</code> : on écrit un <code>while</code> avec la <b>négation</b> de la condition d'arrêt (<code>while not (condition_d_arrêt)</code>), et on fait la première lecture <b>avant</b> la boucle : c'est ce qui garantit au moins un tour. On n'utilise pas <code>break</code>.`),
      'trick', 'قاعدة|: Tant que يكمّل كي الشرط صحيح. Répéter يكمّل حتى الشرط يصير صحيح. الشرطين عكس بعضهم.'),
    B(`Pour, Tant que ou Répéter ?`,
      hT(['Situation', 'Boucle à choisir'], [
        ['Je connais le nombre de répétitions', '<b>Pour</b>'],
        ['Je répète tant qu\'une condition est vraie, peut-être 0 fois', '<b>Tant que</b>'],
        ['Je dois exécuter au moins une fois (saisie contrôlée)', '<b>Répéter … Jusqu\'à</b>'],
        ['Chiffres d\'un nombre, suites, algorithmes d\'Euclide…', '<b>Tant que</b>'],
      ]),
      'idea', 'سؤال واحد: قدّاش من دورة؟ كان نعرف، Pour. كان ما نعرفش وممكن صفر، Tant que. كان لازم مرة على الأقل، Répéter.'),
    B(`Exemple pas à pas : somme des chiffres`,
      hP(`On extrait le dernier chiffre avec <code>mod 10</code>, on l'ajoute, puis on le supprime avec <code>div 10</code>, jusqu'à ce que n vaille 0.`) +
      hD(`s ← 0
Tant que (n ≠ 0) faire
   s ← s + n mod 10
   n ← n div 10
Fin Tant que`, `s = 0
while n != 0:
    s = s + n % 10
    n = n // 10`) +
      hP(`Trace pour n = 4372 :`) +
      hTR(['Tour', 'n au départ', 'n mod 10', 's', 'n div 10'], [['1', '4372', '2', '2', '437'], ['2', '437', '7', '9', '43'], ['3', '43', '3', '12', '4'], ['4', '4', '4', '16', '0']]) +
      hP(`Quand n devient 0, la condition (n ≠ 0) est fausse : la boucle s'arrête avec s = 16.`),
      'trick', 'الجوج المهمّين: n mod 10 يعطيك آخر رقم، و n div 10 يحذفو. الboucle تتعاود حتى n يولي 0.'),
    B(`Contrôle de saisie`,
      hP(`Un programme robuste vérifie les données saisies. Le schéma est toujours le même : <b>répéter la lecture tant que la valeur est invalide</b>.`) +
      hD(`Répéter
   Écrire("Jour du mois (1 à 31) : ")
   Lire(j)
Jusqu'à (j >= 1) et (j <= 31)`, `j = int(input("Jour du mois (1 à 31) : "))
while j < 1 or j > 31:
    j = int(input("Jour du mois (1 à 31) : "))`) +
      hP(`Attention : en <b>Répéter</b> la condition décrit une valeur <b>valide</b> (on s'arrête), en <b>Tant que</b> elle décrit une valeur <b>invalide</b> (on continue). C'est la négation l'une de l'autre.`),
      'warn', 'الشرط في Répéter هو الصحيح (نوقفو). وفي Tant que هو الغالط (نكمّلو). عكس بعضهم: et تولي ou كي ننفي.'),
    B(`Erreurs fréquentes`,
      hUL(`<b>Boucle infinie</b> : la condition ne change jamais (on a oublié de modifier n, ou de relire la valeur).`, `Oublier de <b>lire avant</b> la boucle Tant que : la condition porte sur une variable sans valeur.`, `Confondre la condition de <b>Répéter</b> (arrêt) et celle de <b>Tant que</b> (continuation).`, `<code>n div 10</code> oublié : le dernier chiffre est extrait mais jamais supprimé.`, `Initialiser le compteur ou la somme <b>dans</b> la boucle.`),
      'warn', 'كان البرنامج ما يوقفش: اضغط Ctrl+C وراجع: شنوة اللي يبدّل الشرط داخل الboucle؟'),
  ],
  ex: [
    hX('Débutant', hP(`Lis une note entre 0 et 20 en répétant la saisie tant qu'elle est invalide. Affiche ensuite « Note enregistrée : … ».`),
`Algorithme Saisie
TDO : note : Entier
Début
   Répéter
      Écrire("Note entre 0 et 20 : ")
      Lire(note)
   Jusqu'à (note >= 0) et (note <= 20)
   Écrire("Note enregistrée : ", note)
Fin`,
`note = int(input("Note entre 0 et 20 : "))
while not (note >= 0 and note <= 20):
    note = int(input("Note entre 0 et 20 : "))
print("Note enregistrée :", note)`,
      { io: [['15\n', 'Note enregistrée : 15'], ['25\n-3\n12\n', 'Note enregistrée : 12']] }),
    hX('Débutant', hP(`Lis un entier n > 0. Affiche son nombre de chiffres et la somme de ses chiffres.`),
`Algorithme Chiffres
TDO : n, nb, s : Entier
Début
   Écrire("n = ")
   Lire(n)
   nb ← 0
   s ← 0
   Tant que (n ≠ 0) faire
      s ← s + n mod 10     // dernier chiffre
      n ← n div 10         // on le supprime
      nb ← nb + 1
   Fin Tant que
   Écrire("Nombre de chiffres : ", nb)
   Écrire("Somme des chiffres : ", s)
Fin`,
`n = int(input("n = "))
nb = 0
s = 0
while n != 0:
    s = s + n % 10      # dernier chiffre
    n = n // 10         # on le supprime
    nb = nb + 1
print("Nombre de chiffres :", nb)
print("Somme des chiffres :", s)`,
      { io: [['4372\n', 'Nombre de chiffres : 4\nSomme des chiffres : 16'], ['5\n', 'Nombre de chiffres : 1\nSomme des chiffres : 5'], ['1000\n', 'Nombre de chiffres : 4\nSomme des chiffres : 1']] }),
    hX('Maîtrise', hP(`Lis un entier n > 0. Affiche son <b>miroir</b> (les chiffres dans l'ordre inverse), par exemple 1234 donne 4321.`),
`Algorithme Miroir
TDO : n, m : Entier
Début
   Écrire("n = ")
   Lire(n)
   m ← 0
   Tant que (n ≠ 0) faire
      m ← m * 10 + n mod 10     // on ajoute le dernier chiffre de n à droite de m
      n ← n div 10
   Fin Tant que
   Écrire("Miroir : ", m)
Fin`,
`n = int(input("n = "))
m = 0
while n != 0:
    m = m * 10 + n % 10     # on ajoute le dernier chiffre de n à droite de m
    n = n // 10
print("Miroir :", m)`,
      { io: [['1234\n', 'Miroir : 4321'], ['120\n', 'Miroir : 21'], ['7\n', 'Miroir : 7']] }),
    hX('Maîtrise', hP(`Suite de Syracuse : on part d'un entier n ≥ 1. Tant que n est différent de 1, on remplace n par n / 2 s'il est pair, ou par 3n + 1 s'il est impair. Affiche le nombre d'étapes nécessaires pour atteindre 1.`),
`Algorithme Syracuse
TDO : n, etapes : Entier
Début
   Écrire("n = ")
   Lire(n)
   etapes ← 0
   Tant que (n ≠ 1) faire
      Si (n mod 2 = 0) alors
         n ← n div 2
      Sinon
         n ← 3 * n + 1
      Fin Si
      etapes ← etapes + 1
   Fin Tant que
   Écrire("Étapes : ", etapes)
Fin`,
`n = int(input("n = "))
etapes = 0
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    etapes = etapes + 1
print("Étapes :", etapes)`,
      { io: [['6\n', 'Étapes : 8'], ['1\n', 'Étapes : 0'], ['27\n', 'Étapes : 111']] }),
  ],
  fiche: F([`Tant que (cond) faire … : on teste avant, peut ne jamais s'exécuter`, `Répéter … Jusqu'à (cond) : on teste après, au moins un tour`, `Python : while cond: ; Répéter = while True + break`, `Répéter s'arrête quand la condition est vraie ; Tant que continue quand elle est vraie`, `Dernier chiffre : n mod 10 ; supprimer : n div 10`, `Toujours modifier dans la boucle ce qui est testé`], `Tant que (n ≠ 0) : … n ← n div 10`, [`Boucle infinie`, `Oublier la lecture avant Tant que`, `Mélanger condition d'arrêt et de continuation`, `Oublier n div 10`]),
});

Z('info-sous-programmes', {
  title: 'Fonctions et procédures', min: 40,
  blocks: [
    B(`Pourquoi découper un programme ?`,
      hP(`Un long programme devient vite illisible. On le découpe en petites parties, chacune avec un <b>nom</b> et un rôle précis : les <b>sous-programmes</b>. Avantages :`) +
      hUL(`on écrit le code <b>une seule fois</b> et on l'utilise autant de fois qu'on veut ;`, `chaque partie se <b>teste</b> séparément ;`, `le programme principal se lit comme un plan : <code>saisir</code>, <code>calculer</code>, <code>afficher</code>.`) +
      hP(`Il existe deux sortes de sous-programmes : la <b>fonction</b>, qui <b>renvoie une valeur</b>, et la <b>procédure</b>, qui <b>réalise une action</b> (afficher, remplir) sans rien renvoyer.`),
      'idea', 'الsous-programme كيما آلة صغيرة بإسم: تعطيها حاجة (paramètre) وهي تخدم. الfonction ترجّعلك نتيجة، والprocédure تعمل خدمة (كيما تطبع).'),
    B(`La fonction`,
      hP(`Une fonction reçoit des <b>paramètres</b>, calcule, et <b>renvoie</b> un résultat grâce à <code>Retourner</code>. On la déclare avec le <b>type du résultat</b>.`) +
      hD(`Fonction carre (x : Entier) : Entier
Début
   Retourner x * x
Fin

// Programme principal
y ← carre(5)
Écrire(y)           // affiche 25`, `def carre(x):
    return x * x

# Programme principal
y = carre(5)
print(y)            # affiche 25`) +
      hP(`Une fonction s'<b>utilise dans une expression</b> : <code>y ← carre(5) + 1</code>, <code>Écrire(carre(a))</code>. Dès que <code>Retourner</code> est exécuté, la fonction s'arrête.`),
      'trick', 'الfonction لازم تنتهي بـ Retourner. وكي تناديها تحط النتيجة في متغير ولا تستعملها مباشرة: y ← carre(5).'),
    B(`La procédure`,
      hP(`Une procédure exécute une suite d'instructions mais ne renvoie rien : on l'<b>appelle comme une instruction</b>.`) +
      hD(`Procédure ligne (n : Entier)
TDO : i : Entier
Début
   Pour i de 1 à n faire
      Écrire("*")
   Fin Pour
Fin

// Appel
ligne(5)`, `def ligne(n):
    for i in range(n):
        print("*", end="")
    print()

# Appel
ligne(5)`) +
      hP(`<b>Comment choisir ?</b> Si le sous-programme calcule <b>une</b> valeur dont on a besoin ensuite : fonction. S'il affiche ou modifie quelque chose : procédure.`),
      'idea', 'سؤال: تحب نتيجة وحدة ترجعلك؟ fonction. تحب خدمة (طباعة، ملء تابلو)؟ procédure.'),
    B(`Paramètres formels et effectifs`,
      hP(`Les <b>paramètres formels</b> sont les noms écrits dans l'en-tête du sous-programme (ici <code>x</code>). Les <b>paramètres effectifs</b> sont les valeurs fournies à l'appel (ici <code>5</code> ou <code>a</code>).`,
        `Ils doivent correspondre en <b>nombre</b>, en <b>ordre</b> et en <b>type</b>. À l'appel, la valeur de chaque paramètre effectif est copiée dans le paramètre formel correspondant.`) +
      hD(`Fonction aire (L, l : Réel) : Réel
Début
   Retourner L * l
Fin

s ← aire(8, 3)      // L reçoit 8, l reçoit 3`, `def aire(L, l):
    return L * l

s = aire(8, 3)      # L reçoit 8, l reçoit 3`) +
      hP(`Pour qu'une procédure puisse <b>modifier</b> un tableau reçu en paramètre, on le précède de <code>@</code> en algorithmique : <code>Procédure remplir (@T : Tab ; n : Entier)</code>. En Python, une liste passée en paramètre est modifiable directement.`),
      'warn', 'انتبه: عدد الparamètres وترتيبهم ونوعهم وقت الاستدعاء لازم يطابقو التعريف. aire(3, 8) و aire(8, 3) نفس النتيجة هنا، أما في حالات أخرى النتيجة تتبدّل.'),
    B(`Variables locales et programme principal`,
      hP(`Une variable déclarée <b>dans</b> un sous-programme est <b>locale</b> : elle n'existe que pendant son exécution et n'est pas visible depuis l'extérieur. Deux sous-programmes peuvent donc utiliser le même nom de variable sans se gêner.`) +
      hD(`Fonction somme (n : Entier) : Entier
TDO : i, s : Entier
Début
   s ← 0
   Pour i de 1 à n faire
      s ← s + i
   Fin Pour
   Retourner s
Fin`, `def somme(n):
    s = 0
    for i in range(1, n + 1):
        s = s + i
    return s

print(somme(4))     # 10
# print(s)          # erreur : s est locale à somme`) +
      hP(`Les échanges d'information se font par les <b>paramètres</b> (entrée) et par la <b>valeur retournée</b> (sortie).`),
      'trick', 'قاعدة|: كل متغير يتعرّف داخل الsous-programme يموت كي يكمل. باش تخرّج معلومة، ارجعها بـ Retourner.'),
    B(`Fonction booléenne et programme complet`,
      hP(`Une fonction peut retourner un <b>Booléen</b> : très pratique pour tester une propriété.`) +
      hD(`Fonction est_pair (n : Entier) : Booléen
Début
   Retourner (n mod 2 = 0)
Fin

Algorithme Test
TDO : a : Entier
Début
   Lire(a)
   Si (est_pair(a)) alors
      Écrire("pair")
   Sinon
      Écrire("impair")
   Fin Si
Fin`, `def est_pair(n):
    return n % 2 == 0

a = int(input())
if est_pair(a):
    print("pair")
else:
    print("impair")`) +
      hP(`<code>Si (est_pair(a))</code> suffit : inutile d'écrire <code>= Vrai</code>.`),
      'trick', 'fonction booléenne كيما est_pair تخلّي الشروط تتقرا كي الجملة: Si (est_pair(a)) alors...'),
    B(`Passage par adresse d'un paramètre simple`,
      hP(`Le symbole <code>@</code> devant un paramètre signale un passage <b>par adresse</b> : le sous-programme peut modifier la variable de l'appelant. En Python, les <b>tableaux (listes)</b> sont passés par référence, mais un <b>entier, un réel ou une chaîne ne l'est pas</b> : la procédure qui remplit un <code>@n</code> devient une <b>fonction qui retourne</b> n.`) +
      hDF(`Procédure saisie (@n : Entier)
Début
   Écrire("Donner n : ")
   Lire(n)
Fin

saisie(n)`, `def saisie():
    n = int(input("Donner n : "))
    return n

n = saisie()`, ['Algorithme (@n)', 'Python (fonction qui retourne n)']) +
      hP(`Pour <b>plusieurs</b> résultats, la fonction retourne plusieurs valeurs : <code>sp, ss = diagonales(n, M)</code>.`),
      'warn', 'في Python الentier ما يتبعثش بالعنوان. الprocédure اللي تعمر @n تولّي fonction ترجّع n: n = saisie().'),
    B(`Erreurs fréquentes`,
      hUL(`Oublier <code>Retourner</code> dans une fonction (en Python : <code>return</code>), qui renvoie alors « rien ».`, `Appeler une fonction avec un <b>mauvais nombre</b> de paramètres.`, `Utiliser dans le programme principal une variable <b>locale</b> d'un sous-programme.`, `Écrire <code>carre(5)</code> seul sur une ligne pour « récupérer » le résultat : sans l'affecter ou l'afficher, il est perdu.`, `Afficher avec <code>Écrire</code> <b>dans</b> la fonction au lieu de <code>Retourner</code> le résultat.`),
      'warn', 'الفرق: Écrire يطبع على الشاشة، Retourner يرجّع القيمة للبرنامج. fonction تستعمل Retourner.'),
  ],
  ex: [
    hX('Débutant', hP(`Écris deux fonctions <code>aire(L, l)</code> et <code>perimetre(L, l)</code> pour un rectangle. Le programme principal lit L et l, puis affiche l'aire et le périmètre.`),
`Fonction aire (L, l : Entier) : Entier
Début
   Retourner L * l
Fin

Fonction perimetre (L, l : Entier) : Entier
Début
   Retourner 2 * (L + l)
Fin

Algorithme Rectangle
TDO : L, l : Entier
Début
   Lire(L)
   Lire(l)
   Écrire("Aire : ", aire(L, l))
   Écrire("Périmètre : ", perimetre(L, l))
Fin`,
`def aire(L, l):
    return L * l

def perimetre(L, l):
    return 2 * (L + l)

L = int(input())
l = int(input())
print("Aire :", aire(L, l))
print("Périmètre :", perimetre(L, l))`,
      { io: [['8\n3\n', 'Aire : 24\nPérimètre : 22']] }),
    hX('Débutant', hP(`Écris une fonction <code>max3(a, b, c)</code> qui retourne le plus grand de trois entiers.`),
`Fonction max3 (a, b, c : Entier) : Entier
TDO : m : Entier
Début
   m ← a
   Si (b > m) alors
      m ← b
   Fin Si
   Si (c > m) alors
      m ← c
   Fin Si
   Retourner m
Fin`,
`def max3(a, b, c):
    m = a
    if b > m:
        m = b
    if c > m:
        m = c
    return m`,
      { test: `assert max3(4, 9, 7) == 9
assert max3(9, 4, 7) == 9
assert max3(1, 2, 3) == 3
assert max3(-5, -2, -9) == -2
assert max3(5, 5, 5) == 5
print("ok")` }),
    hX('Maîtrise', hP(`Écris une procédure <code>triangle(n)</code> qui affiche un triangle d'étoiles de n lignes : la ligne i contient i étoiles.`),
`Procédure triangle (n : Entier)
TDO : i, j : Entier
Début
   Pour i de 1 à n faire
      Pour j de 1 à i faire
         Écrire("*")           // sans retour à la ligne
      Fin Pour
      Écrire_ligne()            // passe à la ligne suivante
   Fin Pour
Fin`,
`def triangle(n):
    for i in range(1, n + 1):
        for j in range(i):
            print("*", end="")
        print()                  # passe à la ligne suivante

triangle(4)`,
      { io: [['', '*\n**\n***\n****']] }),
    hX('Maîtrise', hP(`Écris la fonction <code>est_bissextile(an)</code> (une année est bissextile si elle est divisible par 4 mais pas par 100, ou si elle est divisible par 400), puis la fonction <code>nb_jours(mois, an)</code> qui retourne le nombre de jours du mois (1 à 12) de l'année an.`),
`Fonction est_bissextile (an : Entier) : Booléen
Début
   Retourner ((an mod 4 = 0) et (an mod 100 ≠ 0)) ou (an mod 400 = 0)
Fin

Fonction nb_jours (mois, an : Entier) : Entier
Début
   Si (mois = 2) alors
      Si (est_bissextile(an)) alors
         Retourner 29
      Sinon
         Retourner 28
      Fin Si
   Sinon Si (mois = 4) ou (mois = 6) ou (mois = 9) ou (mois = 11) alors
      Retourner 30
   Sinon
      Retourner 31
   Fin Si
Fin`,
`def est_bissextile(an):
    return (an % 4 == 0 and an % 100 != 0) or an % 400 == 0

def nb_jours(mois, an):
    if mois == 2:
        if est_bissextile(an):
            return 29
        else:
            return 28
    elif mois == 4 or mois == 6 or mois == 9 or mois == 11:
        return 30
    else:
        return 31`,
      { test: `assert est_bissextile(2024) and not est_bissextile(2023)
assert not est_bissextile(1900) and est_bissextile(2000)
assert nb_jours(2, 2024) == 29 and nb_jours(2, 2023) == 28
assert nb_jours(4, 2023) == 30 and nb_jours(12, 2023) == 31
print("ok")` }),
  ],
  fiche: F([`Fonction : renvoie une valeur (Retourner) ; Procédure : réalise une action`, `Fonction nom (p : Type) : TypeRésultat … Début … Retourner … Fin`, `Python : def nom(p): … return …`, `Paramètres formels (en-tête) / effectifs (appel) : même nombre, ordre et type`, `Variables locales : invisibles hors du sous-programme`, `@T : le tableau reçu peut être modifié par la procédure`, `Une fonction s'utilise dans une expression, une procédure comme une instruction`], `y ← f(x)   /   p(x)`, [`Oublier Retourner`, `Mauvais nombre de paramètres`, `Utiliser une variable locale à l'extérieur`, `Écrire au lieu de Retourner`]),
});

Z('info-sp-tableau', {
  title: 'Sous-programmes et tableaux', min: 40,
  blocks: [
    B(`Un tableau en paramètre`,
      hP(`On écrit presque toujours des sous-programmes qui travaillent sur un tableau : le <b>remplir</b>, l'<b>afficher</b>, calculer une <b>somme</b>, un <b>maximum</b>, chercher une valeur. Le tableau et son nombre d'éléments <b>n</b> sont passés en paramètres.`,
        `Une procédure qui <b>modifie</b> le tableau (par exemple le remplir) reçoit le tableau précédé de <code>@</code>. Une fonction qui seulement le lit n'en a pas besoin.`) +
      hP(`Dans cet algorithme, le type <code>Tab</code> désigne un tableau d'entiers, défini une fois pour toutes dans le TDNT : <code>Tab = Tableau de 100 Entier</code>.`),
      'idea', 'التابلو يتبعث للsous-programme مع n (عدد العناصر). كان الsous-programme يبدّل فيه، نزيدو @ قبل T.'),
    B(`Remplir et afficher`,
      hD(`Procédure remplir (@T : Tab ; n : Entier)
TDO : i : Entier
Début
   Pour i de 0 à n - 1 faire
      Écrire("T[", i, "] = ")
      Lire(T[i])
   Fin Pour
Fin

Procédure afficher (T : Tab ; n : Entier)
TDO : i : Entier
Début
   Pour i de 0 à n - 1 faire
      Écrire(T[i], " ")
   Fin Pour
Fin`, `def remplir(T, n):
    for i in range(n):
        T.append(int(input("T[" + str(i) + "] = ")))

def afficher(T, n):
    for i in range(n):
        print(T[i], end=" ")
    print()`) +
      hP(`En Python, <code>remplir</code> reçoit une liste vide et la complète : comme la liste est passée sans copie, le programme principal voit les valeurs ajoutées.`),
      'trick', 'في Python الliste تتبعث بدون نسخ: كان الsous-programme يزيد فيها، البرنامج الرئيسي يشوف التغيير.'),
    B(`Somme, moyenne, maximum`,
      hP(`Ces calculs retournent <b>une valeur</b> : on utilise des <b>fonctions</b>.`) +
      hD(`Fonction somme (T : Tab ; n : Entier) : Entier
TDO : i, s : Entier
Début
   s ← 0
   Pour i de 0 à n - 1 faire
      s ← s + T[i]
   Fin Pour
   Retourner s
Fin

Fonction maximum (T : Tab ; n : Entier) : Entier
TDO : i, m : Entier
Début
   m ← T[0]
   Pour i de 1 à n - 1 faire
      Si (T[i] > m) alors
         m ← T[i]
      Fin Si
   Fin Pour
   Retourner m
Fin`, `def somme(T, n):
    s = 0
    for i in range(n):
        s = s + T[i]
    return s

def maximum(T, n):
    m = T[0]
    for i in range(1, n):
        if T[i] > m:
            m = T[i]
    return m`) +
      hP(`La moyenne se calcule dans le programme principal : <code>somme(T, n) / n</code>.`),
      'idea', 'نفس الفكرة متاع الفصل اللي فات، كان الفرق إنها تتحط في fonction ونستعملها كل مرة بإسمها.'),
    B(`Position du minimum et recherche`,
      hP(`Retourner une <b>position</b> est plus informatif que retourner une valeur : on retrouve la valeur avec <code>T[p]</code>.`) +
      hD(`Fonction pos_min (T : Tab ; n : Entier) : Entier
TDO : i, p : Entier
Début
   p ← 0
   Pour i de 1 à n - 1 faire
      Si (T[i] < T[p]) alors
         p ← i
      Fin Si
   Fin Pour
   Retourner p
Fin

Fonction present (T : Tab ; n, x : Entier) : Booléen
TDO : i : Entier
Début
   Pour i de 0 à n - 1 faire
      Si (T[i] = x) alors
         Retourner Vrai
      Fin Si
   Fin Pour
   Retourner Faux
Fin`, `def pos_min(T, n):
    p = 0
    for i in range(1, n):
        if T[i] < T[p]:
            p = i
    return p

def present(T, n, x):
    for i in range(n):
        if T[i] == x:
            return True
    return False`) +
      hP(`Dans <code>present</code>, le <code>Retourner Vrai</code> arrête la fonction dès que x est trouvé. Le <code>Retourner Faux</code> est <b>après</b> la boucle : on n'y arrive que si rien n'a été trouvé.`),
      'warn', 'انتبه: Retourner Faux لازم يجي بعد الboucle، موش داخلها. كان حطيتو داخلها الfonction تتوقف في أول عنصر!'),
    B(`Un programme complet`,
      hP(`Le programme principal ne fait qu'<b>appeler</b> les sous-programmes : il se lit comme un plan.`) +
      hD(`Algorithme Statistiques
TDO : T : Tab ; n : Entier
Début
   Écrire("n = ")
   Lire(n)
   remplir(T, n)
   afficher(T, n)
   Écrire("Somme : ", somme(T, n))
   Écrire("Moyenne : ", somme(T, n) / n)
   Écrire("Maximum : ", maximum(T, n))
Fin`, `n = int(input("n = "))
T = []
remplir(T, n)
afficher(T, n)
print("Somme :", somme(T, n))
print("Moyenne :", somme(T, n) / n)
print("Maximum :", maximum(T, n))`) +
      hP(`Pour tester, on essaie avec un petit tableau dont on connaît le résultat : [4, 9, 2] doit donner somme 15, moyenne 5.0, maximum 9.`),
      'trick', 'أحسن طريقة للاختبار: تابلو صغير تعرف نتيجتو بالذهن [4, 9, 2] → المجموع 15. كان البرنامج يعطي غير هكا، فما غلطة.'),
    B(`Modifier un tableau dans un sous-programme`,
      hP(`Une procédure qui <b>transforme</b> le tableau (remplacer les négatifs par 0, doubler chaque valeur…) reçoit <code>@T</code>.`) +
      hD(`Procédure doubler (@T : Tab ; n : Entier)
TDO : i : Entier
Début
   Pour i de 0 à n - 1 faire
      T[i] ← 2 * T[i]
   Fin Pour
Fin`, `def doubler(T, n):
    for i in range(n):
        T[i] = 2 * T[i]

T = [1, 2, 3]
doubler(T, 3)
print(T)         # [2, 4, 6]`),
      'idea', 'كي نبدّل في التابلو داخل procedure نستعمل @. الfonction اللي تقرا برك ما تحتاجش @.'),
    B(`Erreurs fréquentes`,
      hUL(`Passer le tableau sans son nombre d'éléments <b>n</b> (le sous-programme ne sait pas où s'arrêter).`, `Initialiser le maximum à 0 au lieu de <code>T[0]</code>.`, `Mettre <code>Retourner Faux</code> dans la boucle de recherche.`, `Oublier <code>@</code> devant le tableau modifié par une procédure.`, `Afficher dans une fonction qui devait retourner une valeur.`),
      'warn', 'راجع دايما: الfonction ترجّع (Retourner)، الprocédure تطبع ولا تبدّل. وn يتبعث مع التابلو.'),
  ],
  ex: [
    hX('Débutant', hP(`Écris la fonction <code>moyenne(T, n)</code> qui retourne la moyenne des n premiers éléments d'un tableau d'entiers.`),
`Fonction moyenne (T : Tab ; n : Entier) : Réel
TDO : i, s : Entier
Début
   s ← 0
   Pour i de 0 à n - 1 faire
      s ← s + T[i]
   Fin Pour
   Retourner s / n
Fin`,
`def moyenne(T, n):
    s = 0
    for i in range(n):
        s = s + T[i]
    return s / n`,
      { test: `assert moyenne([4, 9, 2], 3) == 5.0
assert moyenne([10, 20], 2) == 15.0
assert moyenne([7], 1) == 7.0
print("ok")` }),
    hX('Débutant', hP(`Écris la fonction <code>pos_min(T, n)</code> qui retourne l'indice de la première occurrence du plus petit élément.`),
`Fonction pos_min (T : Tab ; n : Entier) : Entier
TDO : i, p : Entier
Début
   p ← 0
   Pour i de 1 à n - 1 faire
      Si (T[i] < T[p]) alors     // < strict : on garde la première occurrence
         p ← i
      Fin Si
   Fin Pour
   Retourner p
Fin`,
`def pos_min(T, n):
    p = 0
    for i in range(1, n):
        if T[i] < T[p]:       # < strict : on garde la première occurrence
            p = i
    return p`,
      { test: `assert pos_min([5, 2, 8, 2], 4) == 1
assert pos_min([3], 1) == 0
assert pos_min([9, 7, 5, 3], 4) == 3
print("ok")` }),
    hX('Maîtrise', hP(`Écris la procédure <code>inverser(T, n)</code> qui inverse le contenu du tableau (sans créer un deuxième tableau).`),
`Procédure inverser (@T : Tab ; n : Entier)
TDO : i, aux : Entier
Début
   Pour i de 0 à (n div 2) - 1 faire
      aux ← T[i]
      T[i] ← T[n - 1 - i]
      T[n - 1 - i] ← aux
   Fin Pour
Fin`,
`def inverser(T, n):
    for i in range(n // 2):
        aux = T[i]
        T[i] = T[n - 1 - i]
        T[n - 1 - i] = aux`,
      { test: `T = [1, 2, 3, 4, 5]
inverser(T, 5)
assert T == [5, 4, 3, 2, 1]
T = [1, 2, 3, 4]
inverser(T, 4)
assert T == [4, 3, 2, 1]
T = [9]
inverser(T, 1)
assert T == [9]
print("ok")` }),
    hX('Maîtrise', hP(`Écris la fonction <code>est_trie(T, n)</code> qui retourne Vrai si le tableau est trié par ordre croissant (chaque élément est inférieur ou égal au suivant), puis la fonction <code>nb_occurrences(T, n, x)</code> qui compte combien de fois x apparaît.`),
`Fonction est_trie (T : Tab ; n : Entier) : Booléen
TDO : i : Entier
Début
   Pour i de 0 à n - 2 faire
      Si (T[i] > T[i + 1]) alors
         Retourner Faux
      Fin Si
   Fin Pour
   Retourner Vrai
Fin

Fonction nb_occurrences (T : Tab ; n, x : Entier) : Entier
TDO : i, c : Entier
Début
   c ← 0
   Pour i de 0 à n - 1 faire
      Si (T[i] = x) alors
         c ← c + 1
      Fin Si
   Fin Pour
   Retourner c
Fin`,
`def est_trie(T, n):
    for i in range(n - 1):
        if T[i] > T[i + 1]:
            return False
    return True

def nb_occurrences(T, n, x):
    c = 0
    for i in range(n):
        if T[i] == x:
            c = c + 1
    return c`,
      { test: `assert est_trie([1, 2, 2, 5], 4)
assert not est_trie([1, 3, 2], 3)
assert est_trie([4], 1)
assert nb_occurrences([3, 1, 3, 3], 4, 3) == 3
assert nb_occurrences([3, 1], 2, 9) == 0
print("ok")` }),
  ],
  fiche: F([`Un tableau se passe avec son nombre d'éléments n`, `@T : la procédure peut modifier le tableau`, `Procédures : remplir, afficher, transformer ; fonctions : somme, maximum, position, recherche`, `Position du min/max : mémoriser l'indice, la valeur est T[p]`, `Dans une recherche, Retourner Faux se place après la boucle`, `Le programme principal appelle les sous-programmes`], `Fonction f (T : Tab ; n : Entier) : Type`, [`Oublier n`, `Retourner Faux dans la boucle`, `Oublier @ sur un tableau modifié`, `Maximum initialisé à 0`]),
});

Z('info-arith', {
  title: 'Diviseurs, nombres premiers, PGCD et PPCM', min: 45,
  blocks: [
    B(`Divisibilité et diviseurs`,
      hP(`a est un <b>diviseur</b> de n si le reste de la division de n par a est nul : <code>n mod a = 0</code>. Tous les algorithmes de ce chapitre reposent sur cette seule idée.`) +
      hD(`Fonction nb_diviseurs (n : Entier) : Entier
TDO : i, c : Entier
Début
   c ← 0
   Pour i de 1 à n faire
      Si (n mod i = 0) alors
         c ← c + 1
      Fin Si
   Fin Pour
   Retourner c
Fin`, `def nb_diviseurs(n):
    c = 0
    for i in range(1, n + 1):
        if n % i == 0:
            c = c + 1
    return c`) +
      hP(`Exemple : 12 a 6 diviseurs (1, 2, 3, 4, 6, 12).`),
      'idea', 'عدد a يقسم n كان الباقي صفر: n mod a = 0. هذا هو الأصل في الفصل الكل.'),
    B(`Nombre premier`,
      hP(`Un entier n ≥ 2 est <b>premier</b> s'il n'a que deux diviseurs : 1 et lui-même. Pour le tester on n'a pas besoin d'aller jusqu'à n : si n a un diviseur, il en a un plus petit ou égal à <b>√n</b>. On teste donc <code>i * i &lt;= n</code>.`) +
      hD(`Fonction premier (n : Entier) : Booléen
TDO : i : Entier
Début
   Si (n < 2) alors
      Retourner Faux
   Fin Si
   i ← 2
   Tant que (i * i <= n) faire
      Si (n mod i = 0) alors
         Retourner Faux
      Fin Si
      i ← i + 1
   Fin Tant que
   Retourner Vrai
Fin`, `def premier(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i = i + 1
    return True`) +
      hP(`Dès qu'un diviseur est trouvé, on retourne Faux. Si la boucle se termine sans diviseur, n est premier.`),
      'warn', 'انتبه: 0 و1 موش premier. وما تحتاجش تدور حتى n، يكفي حتى √n (يعني i*i <= n).'),
    B(`PGCD : l'algorithme d'Euclide`,
      hP(`Le <b>PGCD</b> de a et b est leur plus grand diviseur commun. Euclide a remarqué que <code>PGCD(a, b) = PGCD(b, a mod b)</code>. On répète jusqu'à ce que le reste soit nul : le dernier diviseur non nul est le PGCD.`) +
      hD(`Fonction pgcd (a, b : Entier) : Entier
TDO : r : Entier
Début
   Tant que (b ≠ 0) faire
      r ← a mod b
      a ← b
      b ← r
   Fin Tant que
   Retourner a
Fin`, `def pgcd(a, b):
    while b != 0:
        r = a % b
        a = b
        b = r
    return a`) +
      hP(`Trace pour pgcd(48, 18) :`) +
      hTR(['Tour', 'a', 'b', 'r = a mod b'], [['1', '48', '18', '12'], ['2', '18', '12', '6'], ['3', '12', '6', '0'], ['fin', '6', '0', '']]) +
      hP(`Quand b vaut 0, le PGCD est a = 6.`),
      'trick', 'Euclide: نقسّم ونعاود بـ (b، الباقي) حتى الباقي يولي صفر. آخر عدد ما قسمناش بيه هو PGCD.'),
    B(`PPCM et fractions irréductibles`,
      hP(`Le <b>PPCM</b> de a et b est leur plus petit multiple commun. On le déduit du PGCD :`) +
      `<div class="formula">PPCM(a, b) = (a × b) / PGCD(a, b)</div>` +
      hD(`Fonction ppcm (a, b : Entier) : Entier
Début
   Retourner (a * b) div pgcd(a, b)
Fin

// Fraction a/b irréductible :
g ← pgcd(a, b)
a ← a div g
b ← b div g`, `def ppcm(a, b):
    return (a * b) // pgcd(a, b)

# Fraction a/b irréductible :
g = pgcd(a, b)
a = a // g
b = b // g`) +
      hP(`Exemple : ppcm(4, 6) = 24 / 2 = 12. Et la fraction 18/48 devient 3/8 en divisant par pgcd = 6.`),
      'trick', 'ما تحسبش PPCM من الصفر. احسب PGCD وطبّق القانون. وللكسر: اقسم الجوج على PGCD.'),
    B(`Nombre parfait et factorielle`,
      hP(`Un nombre est <b>parfait</b> s'il est égal à la somme de ses diviseurs <b>propres</b> (tous ses diviseurs sauf lui-même). 6 = 1 + 2 + 3 et 28 = 1 + 2 + 4 + 7 + 14 sont parfaits.`) +
      hD(`Fonction parfait (n : Entier) : Booléen
TDO : i, s : Entier
Début
   s ← 0
   Pour i de 1 à n div 2 faire
      Si (n mod i = 0) alors
         s ← s + i
      Fin Si
   Fin Pour
   Retourner (s = n)
Fin`, `def parfait(n):
    s = 0
    for i in range(1, n // 2 + 1):
        if n % i == 0:
            s = s + i
    return s == n`) +
      hP(`On s'arrête à <code>n div 2</code> car aucun diviseur propre n'est plus grand que la moitié de n. La factorielle n! = 1 × 2 × … × n s'écrit avec un produit initialisé à 1 (voir le chapitre sur la boucle Pour).`),
      'idea', 'الأعداد الكاملة: مجموع القواسم متاعو (ماعدا روحو) يساوي روحو. 6 و28 و496 أمثلة.'),
    B(`Décomposition en facteurs premiers`,
      hP(`Tout entier n ≥ 2 s'écrit comme un produit de nombres premiers : 360 = 2 × 2 × 2 × 3 × 3 × 5. On divise n par le plus petit diviseur possible tant qu'il le divise, puis on passe au suivant.`) +
      hD(`Fonction facteurs (n : Entier) : Tab
// retourne la liste des facteurs premiers de n
TDO : i : Entier ; F : Tab
Début
   i ← 2
   Tant que (n > 1) faire
      Si (n mod i = 0) alors
         ajouter i à F
         n ← n div i
      Sinon
         i ← i + 1
      Fin Si
   Fin Tant que
   Retourner F
Fin`, `def facteurs(n):
    F = []
    i = 2
    while n > 1:
        if n % i == 0:
            F.append(i)
            n = n // i
        else:
            i = i + 1
    return F

print(facteurs(360))   # [2, 2, 2, 3, 3, 5]`) +
      hP(`On ne passe à i + 1 que lorsque i ne divise plus n : c'est ce qui permet de répéter le même facteur plusieurs fois.`),
      'trick', 'فكرة|: نقسّم على 2 كل ما نقدر، بعد على 3، وهكا. الأعداد اللي نلقاو فيها تكون كلها premiers تلقائيا.'),
    B(`Erreurs fréquentes`,
      hUL(`Dire que <b>1</b> est premier (il n'a qu'un seul diviseur) ou oublier le cas <code>n &lt; 2</code>.`, `Tester les diviseurs jusqu'à n au lieu de √n : correct mais très lent.`, `Dans Euclide, mal enchaîner <code>a ← b</code> et <code>b ← r</code> (il faut calculer r d'abord).`, `Oublier que <code>(a * b) div pgcd</code> est un <b>quotient entier</b> (div, ou // en Python).`, `Mettre <code>Retourner Vrai</code> dans la boucle de <code>premier</code> au lieu de <b>après</b>.`),
      'warn', 'في Euclide الترتيب مهم: r ← a mod b أول، بعد a ← b، بعد b ← r. كان تقلبهم تضيع قيمة.'),
  ],
  ex: [
    hX('Débutant', hP(`Écris la fonction <code>premier(n)</code>, puis un programme qui lit n et affiche tous les nombres premiers inférieurs ou égaux à n.`),
`Fonction premier (n : Entier) : Booléen
TDO : i : Entier
Début
   Si (n < 2) alors
      Retourner Faux
   Fin Si
   i ← 2
   Tant que (i * i <= n) faire
      Si (n mod i = 0) alors
         Retourner Faux
      Fin Si
      i ← i + 1
   Fin Tant que
   Retourner Vrai
Fin

Algorithme ListePremiers
TDO : n, k : Entier
Début
   Lire(n)
   Pour k de 2 à n faire
      Si (premier(k)) alors
         Écrire(k, " ")
      Fin Si
   Fin Pour
Fin`,
`def premier(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i = i + 1
    return True

n = int(input())
for k in range(2, n + 1):
    if premier(k):
        print(k, end=" ")
print()`,
      { io: [['20\n', '2 3 5 7 11 13 17 19'], ['2\n', '2'], ['10\n', '2 3 5 7']] }),
    hX('Débutant', hP(`Écris les fonctions <code>pgcd(a, b)</code> et <code>ppcm(a, b)</code>. Le programme lit a et b, puis affiche le PGCD, le PPCM et la fraction a/b simplifiée.`),
`Fonction pgcd (a, b : Entier) : Entier
TDO : r : Entier
Début
   Tant que (b ≠ 0) faire
      r ← a mod b
      a ← b
      b ← r
   Fin Tant que
   Retourner a
Fin

Fonction ppcm (a, b : Entier) : Entier
Début
   Retourner (a * b) div pgcd(a, b)
Fin

Algorithme Fraction
TDO : a, b, g : Entier
Début
   Lire(a)
   Lire(b)
   g ← pgcd(a, b)
   Écrire("PGCD : ", g)
   Écrire("PPCM : ", ppcm(a, b))
   Écrire("Fraction simplifiée : ", a div g, "/", b div g)
Fin`,
`def pgcd(a, b):
    while b != 0:
        r = a % b
        a = b
        b = r
    return a

def ppcm(a, b):
    return (a * b) // pgcd(a, b)

a = int(input())
b = int(input())
g = pgcd(a, b)
print("PGCD :", g)
print("PPCM :", ppcm(a, b))
print("Fraction simplifiée :", str(a // g) + "/" + str(b // g))`,
      { io: [['18\n48\n', 'PGCD : 6\nPPCM : 144\nFraction simplifiée : 3/8'], ['7\n5\n', 'PGCD : 1\nPPCM : 35\nFraction simplifiée : 7/5']] }),
    hX('Maîtrise', hP(`Écris la fonction <code>parfait(n)</code>, puis affiche tous les nombres parfaits inférieurs ou égaux à un entier n lu au clavier.`),
`Fonction parfait (n : Entier) : Booléen
TDO : i, s : Entier
Début
   s ← 0
   Pour i de 1 à n div 2 faire
      Si (n mod i = 0) alors
         s ← s + i
      Fin Si
   Fin Pour
   Retourner (s = n)
Fin

Algorithme Parfaits
TDO : n, k : Entier
Début
   Lire(n)
   Pour k de 2 à n faire
      Si (parfait(k)) alors
         Écrire(k, " ")
      Fin Si
   Fin Pour
Fin`,
`def parfait(n):
    s = 0
    for i in range(1, n // 2 + 1):
        if n % i == 0:
            s = s + i
    return s == n

n = int(input())
for k in range(2, n + 1):
    if parfait(k):
        print(k, end=" ")
print()`,
      { io: [['500\n', '6 28 496'], ['10\n', '6']] }),
    hX('Maîtrise', hP(`Écris la fonction <code>facteurs(n)</code> qui retourne la liste des facteurs premiers de n (avec répétitions). Par exemple, pour 360 : 2, 2, 2, 3, 3, 5.`),
`Fonction facteurs (n : Entier) : Tab
TDO : i, k : Entier ; F : Tab
Début
   i ← 2
   k ← 0                        // nombre de facteurs trouvés
   Tant que (n > 1) faire
      Si (n mod i = 0) alors
         F[k] ← i
         k ← k + 1
         n ← n div i
      Sinon
         i ← i + 1
      Fin Si
   Fin Tant que
   Retourner F
Fin`,
`def facteurs(n):
    F = []
    i = 2
    while n > 1:
        if n % i == 0:
            F.append(i)
            n = n // i
        else:
            i = i + 1
    return F`,
      { test: `assert facteurs(360) == [2, 2, 2, 3, 3, 5]
assert facteurs(13) == [13]
assert facteurs(1) == []
assert facteurs(100) == [2, 2, 5, 5]
print("ok")` }),
  ],
  fiche: F([`n est divisible par a si n mod a = 0`, `Premier : n ≥ 2, aucun diviseur de 2 à √n (i * i ≤ n)`, `PGCD (Euclide) : tant que b ≠ 0 : r ← a mod b ; a ← b ; b ← r ; résultat a`, `PPCM = (a × b) div PGCD`, `Fraction irréductible : diviser numérateur et dénominateur par le PGCD`, `Parfait : somme des diviseurs propres = n`, `Décomposition : diviser par i tant que i divise, sinon i ← i + 1`], `PPCM(a, b) = (a × b) / PGCD(a, b)`, [`1 considéré comme premier`, `Mauvais ordre des affectations dans Euclide`, `Retourner Vrai dans la boucle de premier`, `Diviser avec / au lieu de div`]),
});

Z('info-recherche', {
  title: 'Recherche séquentielle et dichotomique', min: 40,
  blocks: [
    B(`Le problème`,
      hP(`Chercher une valeur dans un tableau est l'opération la plus courante en informatique : un élève dans une liste, un mot dans un dictionnaire, un produit dans un stock. On veut savoir <b>si</b> la valeur est présente et <b>où</b>.`,
        `Il existe deux méthodes selon que le tableau est trié ou non : la recherche <b>séquentielle</b> (toujours possible) et la recherche <b>dichotomique</b> (beaucoup plus rapide, mais le tableau doit être <b>trié</b>).`),
      'idea', 'تقلّب على كلمة في قاموس: كان القاموس مرتب (A..Z) تقلّب بذكاء. كان مبعثر لازم تقرا ورقة ورقة.'),
    B(`La recherche séquentielle`,
      hP(`On parcourt le tableau <b>case par case</b>, depuis le début, jusqu'à trouver x ou arriver à la fin.`) +
      hD(`Fonction recherche (T : Tab ; n, x : Entier) : Entier
TDO : i : Entier
Début
   i ← 0
   Tant que (i < n) et (T[i] ≠ x) faire
      i ← i + 1
   Fin Tant que
   Si (i < n) alors
      Retourner i
   Sinon
      Retourner -1
   Fin Si
Fin`, `def recherche(T, n, x):
    i = 0
    while i < n and T[i] != x:
        i = i + 1
    if i < n:
        return i
    else:
        return -1`) +
      hP(`La fonction retourne l'<b>indice</b> de la première occurrence, ou <b>-1</b> si x est absent. Dans la condition, <code>i &lt; n</code> est testé <b>avant</b> <code>T[i]</code> pour ne jamais lire en dehors du tableau.`),
      'warn', 'الترتيب في الشرط مهم: (i < n) et (T[i] ≠ x). كان قلبتهم تقرا T[n] اللي ما موجودة وتجيك غلطة.'),
    B(`La recherche dichotomique`,
      hP(`Quand le tableau est <b>trié</b> par ordre croissant, on regarde la case du <b>milieu</b> : si elle contient x, on a fini ; si x est plus petit, on continue dans la moitié gauche ; sinon dans la moitié droite. À chaque étape, on élimine la moitié des cases.`) +
      hD(`Fonction dicho (T : Tab ; n, x : Entier) : Entier
TDO : d, f, m : Entier
Début
   d ← 0
   f ← n - 1
   Tant que (d <= f) faire
      m ← (d + f) div 2
      Si (T[m] = x) alors
         Retourner m
      Sinon Si (x < T[m]) alors
         f ← m - 1
      Sinon
         d ← m + 1
      Fin Si
   Fin Tant que
   Retourner -1
Fin`, `def dicho(T, n, x):
    d = 0
    f = n - 1
    while d <= f:
        m = (d + f) // 2
        if T[m] == x:
            return m
        elif x < T[m]:
            f = m - 1
        else:
            d = m + 1
    return -1`),
      'trick', 'dichotomie = نقسّم على 2 في كل مرة. القاموس: تفتح في النص، تشوف الجيهة، وترمي النصف الآخر. التابلو لازم يكون مرتب.'),
    B(`Exemple pas à pas`,
      hP(`On cherche x = 25 dans T = [3, 8, 12, 17, 25, 31, 40] (n = 7).`) +
      hTR(['Étape', 'd', 'f', 'm', 'T[m]', 'Décision'], [['1', '0', '6', '3', '17', '25 > 17 : d ← 4'], ['2', '4', '6', '5', '31', '25 < 31 : f ← 4'], ['3', '4', '4', '4', '25', 'trouvé : retourne 4']]) +
      hP(`Seulement 3 comparaisons au lieu de 5 en séquentiel. Pour 1 000 000 de cases, la dichotomie en demande au plus <b>20</b>, contre 1 000 000 pour la séquentielle.`),
      'idea', 'في مليون خانة: dichotomie تحتاج 20 مقارنة برك! ساعات الفرق بين برنامج سريع وبرنامج بطيء.'),
    B(`Séquentielle ou dichotomique ?`,
      hT(['', 'Séquentielle', 'Dichotomique'], [
        ['Tableau trié nécessaire', 'Non', '<b>Oui</b>'],
        ['Nombre de comparaisons (n cases)', 'jusqu\'à n', 'environ log₂(n)'],
        ['Quand l\'utiliser', 'tableau non trié, petit tableau', 'grand tableau trié'],
      ]) +
      hP(`Variantes de la séquentielle : <b>compter</b> les occurrences (parcours complet), chercher la <b>dernière</b> occurrence (parcours depuis la fin), chercher le premier élément qui vérifie une condition.`),
      'trick', 'قاعدة|: تابلو مرتب وكبير؟ dichotomie. غير مرتب؟ séquentielle. ما تنساش: dichotomie على تابلو مبعثر تعطي نتيجة غالطة.'),
    B(`Erreurs fréquentes`,
      hUL(`Utiliser la dichotomie sur un tableau <b>non trié</b> : le résultat est faux.`, `Dans la condition séquentielle, écrire <code>T[i] ≠ x et i &lt; n</code> : on lit T[n] avant de tester i.`, `Oublier <code>m - 1</code> ou <code>m + 1</code> : <b>boucle infinie</b>.`, `Retourner 0 quand x est absent : 0 est un indice valide, on retourne <b>-1</b>.`, `Calculer <code>m</code> en dehors de la boucle.`),
      'warn', 'الغلط الكلاسيكي: m-1 و m+1. كان تنسى الواحد، الdépart والfin ما يتقدّموش وتبقى في دورة للأبد.'),
  ],
  ex: [
    hX('Débutant', hP(`Écris la fonction <code>recherche(T, n, x)</code> qui retourne l'indice de la première occurrence de x dans T, ou -1 si x est absent.`),
`Fonction recherche (T : Tab ; n, x : Entier) : Entier
TDO : i : Entier
Début
   i ← 0
   Tant que (i < n) et (T[i] ≠ x) faire
      i ← i + 1
   Fin Tant que
   Si (i < n) alors
      Retourner i
   Sinon
      Retourner -1
   Fin Si
Fin`,
`def recherche(T, n, x):
    i = 0
    while i < n and T[i] != x:
        i = i + 1
    if i < n:
        return i
    else:
        return -1`,
      { test: `assert recherche([5, 8, 3, 8], 4, 8) == 1
assert recherche([5, 8, 3], 3, 9) == -1
assert recherche([4], 1, 4) == 0
assert recherche([], 0, 1) == -1
print("ok")` }),
    hX('Débutant', hP(`Écris la fonction <code>derniere_pos(T, n, x)</code> qui retourne l'indice de la <b>dernière</b> occurrence de x (ou -1), et la fonction <code>nb_occ(T, n, x)</code> qui compte les occurrences.`),
`Fonction derniere_pos (T : Tab ; n, x : Entier) : Entier
TDO : i : Entier
Début
   i ← n - 1                       // on part de la fin
   Tant que (i >= 0) et (T[i] ≠ x) faire
      i ← i - 1
   Fin Tant que
   Retourner i                      // vaut -1 si x est absent
Fin

Fonction nb_occ (T : Tab ; n, x : Entier) : Entier
TDO : i, c : Entier
Début
   c ← 0
   Pour i de 0 à n - 1 faire
      Si (T[i] = x) alors
         c ← c + 1
      Fin Si
   Fin Pour
   Retourner c
Fin`,
`def derniere_pos(T, n, x):
    i = n - 1                       # on part de la fin
    while i >= 0 and T[i] != x:
        i = i - 1
    return i                        # vaut -1 si x est absent

def nb_occ(T, n, x):
    c = 0
    for i in range(n):
        if T[i] == x:
            c = c + 1
    return c`,
      { test: `assert derniere_pos([5, 8, 3, 8], 4, 8) == 3
assert derniere_pos([5, 8], 2, 1) == -1
assert nb_occ([5, 8, 3, 8], 4, 8) == 2
assert nb_occ([1, 2], 2, 7) == 0
print("ok")` }),
    hX('Maîtrise', hP(`Écris la fonction <code>dicho(T, n, x)</code> qui retourne l'indice de x dans le tableau <b>trié</b> T, ou -1 si x est absent.`),
`Fonction dicho (T : Tab ; n, x : Entier) : Entier
TDO : d, f, m : Entier
Début
   d ← 0
   f ← n - 1
   Tant que (d <= f) faire
      m ← (d + f) div 2
      Si (T[m] = x) alors
         Retourner m
      Sinon Si (x < T[m]) alors
         f ← m - 1
      Sinon
         d ← m + 1
      Fin Si
   Fin Tant que
   Retourner -1
Fin`,
`def dicho(T, n, x):
    d = 0
    f = n - 1
    while d <= f:
        m = (d + f) // 2
        if T[m] == x:
            return m
        elif x < T[m]:
            f = m - 1
        else:
            d = m + 1
    return -1`,
      { test: `T = [3, 8, 12, 17, 25, 31, 40]
assert dicho(T, 7, 25) == 4
assert dicho(T, 7, 3) == 0 and dicho(T, 7, 40) == 6
assert dicho(T, 7, 10) == -1 and dicho(T, 7, 99) == -1 and dicho(T, 7, 0) == -1
assert dicho([], 0, 5) == -1
for k in range(len(T)):
    assert dicho(T, 7, T[k]) == k
print("ok")` }),
    hX('Maîtrise', hP(`Modifie la recherche dichotomique pour qu'elle retourne <b>deux résultats</b> : l'indice de x (ou -1) et le <b>nombre de comparaisons</b> effectuées avec T[m]. (En Python, une fonction peut retourner deux valeurs ; en algorithmique, on utilise une procédure avec deux paramètres modifiables <code>@pos</code> et <code>@nb</code>.) Vérifie qu'on trouve 25 dans un tableau de 7 éléments en 3 comparaisons.`),
`Procédure dicho_nb (T : Tab ; n, x : Entier ; @pos, @nb : Entier)
TDO : d, f, m : Entier
Début
   d ← 0
   f ← n - 1
   nb ← 0
   pos ← -1
   Tant que (d <= f) et (pos = -1) faire
      m ← (d + f) div 2
      nb ← nb + 1                  // une comparaison de plus
      Si (T[m] = x) alors
         pos ← m
      Sinon Si (x < T[m]) alors
         f ← m - 1
      Sinon
         d ← m + 1
      Fin Si
   Fin Tant que
Fin`,
`def dicho_nb(T, n, x):
    d = 0
    f = n - 1
    nb = 0
    while d <= f:
        m = (d + f) // 2
        nb = nb + 1                  # une comparaison de plus
        if T[m] == x:
            return m, nb
        elif x < T[m]:
            f = m - 1
        else:
            d = m + 1
    return -1, nb`,
      { test: `T = [3, 8, 12, 17, 25, 31, 40]
assert dicho_nb(T, 7, 25) == (4, 3)
assert dicho_nb(T, 7, 17) == (3, 1)
assert dicho_nb(T, 7, 5) == (-1, 3)
big = list(range(0, 2000, 2))
pos, nb = dicho_nb(big, len(big), 1998)
assert pos == 999 and nb <= 10
print("ok")` }),
  ],
  fiche: F([`Séquentielle : parcourir jusqu'à trouver ou finir, marche sur tout tableau`, `Condition : (i < n) et (T[i] ≠ x), dans cet ordre`, `Dichotomique : tableau TRIÉ, comparer au milieu m = (d + f) div 2`, `x < T[m] : f ← m − 1 ; x > T[m] : d ← m + 1`, `Dichotomie : environ log₂(n) comparaisons`, `Retourner -1 si absent (0 est un indice valide)`], `m = (d + f) div 2`, [`Dichotomie sur un tableau non trié`, `Condition mal ordonnée (T[n] lu)`, `Oublier m ± 1 : boucle infinie`, `Retourner 0 pour « absent »`]),
});

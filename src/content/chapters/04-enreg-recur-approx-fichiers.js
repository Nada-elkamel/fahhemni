Z('info-enreg', {
  title: 'Enregistrements et tableaux d\'enregistrements', min: 40,
  blocks: [
    B(`Pourquoi un enregistrement ?`,
      hP(`Un tableau regroupe des valeurs du <b>même type</b>. Mais une fiche d'élève contient des informations de <b>types différents</b> : un nom (chaîne), une moyenne (réel), une classe (chaîne), un âge (entier). On les regroupe dans un <b>enregistrement</b>, composé de plusieurs <b>champs</b>, chacun avec son nom et son type.`),
      'idea', 'التابلو: عناصرو كلهم نفس النوع. الenregistrement كيما بطاقة تلميذ: فيها اسم ومعدّل وقسم، أنواع مختلفة.'),
    B(`Définir un type enregistrement`,
      hP(`On définit d'abord le <b>type</b> (le modèle de la fiche) dans le TDNT, puis on déclare des variables de ce type. On accède à un champ avec un <b>point</b> : <code>e.nom</code>. En Python, on peut représenter un enregistrement par un <b>dictionnaire</b> (clé → valeur).`) +
      hD(`TDNT :
   Type Eleve = Enregistrement
      nom : Chaîne
      moy : Réel
      classe : Chaîne
   Fin Eleve

TDO :
   e : Eleve

e.nom ← "Sami"
e.moy ← 14.5
e.classe ← "3 Info"
Écrire(e.nom, " : ", e.moy)`, `e = {}
e["nom"] = "Sami"
e["moy"] = 14.5
e["classe"] = "3 Info"
print(e["nom"], ":", e["moy"])

# ou directement :
e = {"nom": "Sami", "moy": 14.5, "classe": "3 Info"}`),
      'trick', 'e.nom في الخوارزمية = e["nom"] في Python. النقطة تقول "من الفيشة e خذ الحقل nom".'),
    B(`Saisir et afficher une fiche`,
      hP(`Une fonction peut retourner un enregistrement : on l'utilise pour <b>saisir</b> une fiche.`) +
      hD(`Fonction saisir () : Eleve
TDO : e : Eleve
Début
   Écrire("Nom : ")
   Lire(e.nom)
   Écrire("Moyenne : ")
   Lire(e.moy)
   Retourner e
Fin

Procédure afficher (e : Eleve)
Début
   Écrire(e.nom, " : ", e.moy)
Fin`, `def saisir():
    e = {}
    e["nom"] = input("Nom : ")
    e["moy"] = float(input("Moyenne : "))
    return e

def afficher(e):
    print(e["nom"], ":", e["moy"])`),
      'idea', 'نفس منطق الsous-programmes: saisir ترجّع فيشة، afficher تطبعها.'),
    B(`Tableau d'enregistrements`,
      hP(`Pour gérer toute une classe, on crée un <b>tableau dont chaque case est un enregistrement</b>. <code>T[i].nom</code> est le nom de l'élève numéro i ; <code>T[i].moy</code> sa moyenne.`) +
      hD(`TDO :
   T : Tableau de 30 Eleve

Pour i de 0 à n - 1 faire
   T[i] ← saisir()
Fin Pour
Pour i de 0 à n - 1 faire
   afficher(T[i])
Fin Pour`, `T = []
for i in range(n):
    T.append(saisir())
for i in range(n):
    afficher(T[i])

print(T[0]["nom"])         # champ d'une case`) +
      hTR(['i', 'T[i].nom', 'T[i].moy'], [['0', 'Aya', '15'], ['1', 'Sami', '12'], ['2', 'Nour', '18']]),
      'trick', 'القراءة|: T[i].nom = "التلميذ نمرة i، وبعد اسمو". T[i] هو الفيشة الكاملة، و.nom هو الحقل.'),
    B(`Les parcours classiques`,
      hP(`Les mêmes parcours que pour un tableau simple, mais on compare ou additionne <b>un champ</b>.`) +
      hD(`s ← 0
Pour i de 0 à n - 1 faire
   s ← s + T[i].moy
Fin Pour
moyenne_classe ← s / n

p ← 0
Pour i de 1 à n - 1 faire
   Si (T[i].moy > T[p].moy) alors
      p ← i
   Fin Si
Fin Pour
Écrire(T[p].nom)

Fonction chercher (T : Tab ; n : Entier ; nom : Chaîne) : Entier
// retourne l'indice de l'élève, ou -1`, `s = 0
for i in range(n):
    s = s + T[i]["moy"]
moyenne_classe = s / n

p = 0
for i in range(1, n):
    if T[i]["moy"] > T[p]["moy"]:
        p = i
print(T[p]["nom"])

def chercher(T, n, nom):
    for i in range(n):
        if T[i]["nom"] == nom:
            return i
    return -1`),
      'warn', 'نقارنو الحقل (T[i].moy) موش الفيشة كاملة. المقارنة تكون بين حاجات من نفس النوع.'),
    B(`Trier un tableau d'enregistrements`,
      hP(`On trie selon <b>un champ</b> (la moyenne, par exemple), mais on échange les <b>enregistrements entiers</b> : ainsi le nom suit toujours sa moyenne. Aucun tableau parallèle n'est nécessaire.`) +
      hD(`Répéter
   echange ← Faux
   Pour i de 0 à n - 2 faire
      Si (T[i].moy < T[i + 1].moy) alors
         aux ← T[i]               // on échange la fiche entière
         T[i] ← T[i + 1]
         T[i + 1] ← aux
         echange ← Vrai
      Fin Si
   Fin Pour
Jusqu'à (echange = Faux)`, `echange = True
while echange:
    echange = False
    for i in range(n - 1):
        if T[i]["moy"] < T[i + 1]["moy"]:
            aux = T[i]               # on échange la fiche entière
            T[i] = T[i + 1]
            T[i + 1] = aux
            echange = True`),
      'idea', 'نبدّلو الفيشة كاملة، موش الحقل وحدو. هكا الاسم يبقى مع المعدّل متاعو.'),
    B(`Erreurs fréquentes`,
      hUL(`Écrire <code>T.nom[i]</code> au lieu de <code>T[i].nom</code>.`, `Comparer deux enregistrements entiers au lieu d'un champ.`, `Échanger seulement le champ trié : les autres champs ne suivent plus.`, `Oublier de <b>définir le type</b> avant de déclarer la variable.`, `En Python, <code>e = T[0]</code> ne copie pas : <code>e</code> et <code>T[0]</code> sont le <b>même</b> dictionnaire.`),
      'warn', 'الترتيب: T[i].nom (الفيشة أول، بعد الحقل) موش T.nom[i].'),
  ],
  ex: [
    hX('Débutant', hP(`Définis un enregistrement Produit (nom, prix, quantité). Lis un produit puis affiche « nom : valeur DT », où valeur est le prix multiplié par la quantité.`),
`TDNT :
   Type Produit = Enregistrement
      nom : Chaîne
      prix : Réel
      qte : Entier
   Fin Produit

Algorithme Stock
TDO : p : Produit
Début
   Lire(p.nom)
   Lire(p.prix)
   Lire(p.qte)
   Écrire(p.nom, " : ", p.prix * p.qte, " DT")
Fin`,
`p = {}
p["nom"] = input()
p["prix"] = float(input())
p["qte"] = int(input())
print(p["nom"], ":", p["prix"] * p["qte"], "DT")`,
      { io: [['Stylo\n1.5\n10\n', 'Stylo : 15.0 DT'], ['Cahier\n2\n3\n', 'Cahier : 6.0 DT']] }),
    hX('Débutant', hP(`Lis n élèves (nom, moyenne) dans un tableau d'enregistrements. Affiche la moyenne générale de la classe.`),
`Algorithme MoyenneClasse
TDO : T : Tableau de 30 Eleve ; n, i : Entier ; s : Réel
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i].nom)
      Lire(T[i].moy)
   Fin Pour
   s ← 0
   Pour i de 0 à n - 1 faire
      s ← s + T[i].moy
   Fin Pour
   Écrire("Moyenne de la classe : ", s / n)
Fin`,
`n = int(input())
T = []
for i in range(n):
    e = {}
    e["nom"] = input()
    e["moy"] = float(input())
    T.append(e)
s = 0
for i in range(n):
    s = s + T[i]["moy"]
print("Moyenne de la classe :", s / n)`,
      { io: [['3\nAya\n15\nSami\n12\nNour\n18\n', 'Moyenne de la classe : 15.0']] }),
    hX('Maîtrise', hP(`Écris la fonction <code>meilleur(T, n)</code> qui retourne l'enregistrement de l'élève ayant la plus grande moyenne, et la fonction <code>chercher(T, n, nom)</code> qui retourne l'indice de l'élève de ce nom, ou -1.`),
`Fonction meilleur (T : Tab ; n : Entier) : Eleve
TDO : i, p : Entier
Début
   p ← 0
   Pour i de 1 à n - 1 faire
      Si (T[i].moy > T[p].moy) alors
         p ← i
      Fin Si
   Fin Pour
   Retourner T[p]
Fin

Fonction chercher (T : Tab ; n : Entier ; nom : Chaîne) : Entier
TDO : i : Entier
Début
   Pour i de 0 à n - 1 faire
      Si (T[i].nom = nom) alors
         Retourner i
      Fin Si
   Fin Pour
   Retourner -1
Fin`,
`def meilleur(T, n):
    p = 0
    for i in range(1, n):
        if T[i]["moy"] > T[p]["moy"]:
            p = i
    return T[p]

def chercher(T, n, nom):
    for i in range(n):
        if T[i]["nom"] == nom:
            return i
    return -1`,
      { test: `T = [{"nom": "Aya", "moy": 15}, {"nom": "Sami", "moy": 12}, {"nom": "Nour", "moy": 18}]
assert meilleur(T, 3)["nom"] == "Nour"
assert chercher(T, 3, "Sami") == 1
assert chercher(T, 3, "Karim") == -1
assert meilleur(T[:1], 1)["nom"] == "Aya"
print("ok")` }),
    hX('Maîtrise', hP(`Écris la procédure <code>trier_par_prix(T, n)</code> qui trie un tableau de produits (nom, prix) par prix <b>croissant</b> avec le tri à bulles, en échangeant les enregistrements entiers.`),
`Procédure trier_par_prix (@T : Tab ; n : Entier)
TDO : i : Entier ; aux : Produit ; echange : Booléen
Début
   Répéter
      echange ← Faux
      Pour i de 0 à n - 2 faire
         Si (T[i].prix > T[i + 1].prix) alors
            aux ← T[i]                // la fiche entière
            T[i] ← T[i + 1]
            T[i + 1] ← aux
            echange ← Vrai
         Fin Si
      Fin Pour
   Jusqu'à (echange = Faux)
Fin`,
`def trier_par_prix(T, n):
    echange = True
    while echange:
        echange = False
        for i in range(n - 1):
            if T[i]["prix"] > T[i + 1]["prix"]:
                aux = T[i]                # la fiche entière
                T[i] = T[i + 1]
                T[i + 1] = aux
                echange = True`,
      { test: `T = [{"nom": "Cahier", "prix": 2.5}, {"nom": "Stylo", "prix": 1.0}, {"nom": "Règle", "prix": 1.75}]
trier_par_prix(T, 3)
assert [p["nom"] for p in T] == ["Stylo", "Règle", "Cahier"]
assert [p["prix"] for p in T] == [1.0, 1.75, 2.5]
print("ok")` }),
  ],
  fiche: F([`Enregistrement : plusieurs champs de types différents`, `Type Nom = Enregistrement … Fin Nom (dans le TDNT)`, `Accès à un champ : variable.champ ; Python : dictionnaire e["champ"]`, `Tableau d'enregistrements : T[i].champ`, `Parcours : comparer ou cumuler un champ`, `Trier selon un champ en échangeant les fiches entières`], `T[i].champ   /   T[i]["champ"]`, [`T.nom[i] au lieu de T[i].nom`, `Échanger un seul champ en triant`, `Oublier de définir le type`, `Croire que e = T[0] fait une copie en Python`]),
});

Z('info-recur', {
  title: 'Algorithmes récurrents (suites)', min: 40,
  blocks: [
    B(`Une suite définie par récurrence`,
      hP(`Une suite est définie par récurrence quand on donne son <b>premier terme</b> et une <b>relation</b> qui permet de calculer chaque terme à partir du précédent. Exemple : u₀ = 2 et uₙ₊₁ = 3uₙ − 1, ce qui donne 2, 5, 14, 41, 122…`,
        `Pour calculer le terme de rang n, on n'a <b>pas besoin de garder tous les termes</b> : une seule variable <b>u</b> suffit. On la fait avancer n fois en remplaçant sa valeur par le terme suivant.`),
      'idea', 'ما نخزّنوش كل الأعداد. نحافظو كان على آخر قيمة u، ونبدّلوها في كل دورة: u ← 3×u − 1.'),
    B(`Calculer le terme de rang n`,
      hD(`u ← 2
Pour i de 1 à n faire
   u ← 3 * u - 1
Fin Pour
Écrire(u)`, `u = 2
for i in range(1, n + 1):
    u = 3 * u - 1
print(u)`) +
      hP(`Trace pour n = 3 :`) +
      hTR(['Tour i', 'u avant', 'u ← 3u − 1', 'u après'], [['1', '2', '3×2−1', '5'], ['2', '5', '3×5−1', '14'], ['3', '14', '3×14−1', '41']]) +
      hP(`La boucle fait exactement <b>n</b> tours : on part de u₀ et on arrive à uₙ.`),
      'trick', 'n دورة = نمشيو من u0 حتى un. كان تحب u5 تعمل 5 دورات.'),
    B(`Suites à deux termes précédents : Fibonacci`,
      hP(`Dans la suite de Fibonacci, chaque terme est la somme des <b>deux</b> précédents : F₀ = 0, F₁ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂ (0, 1, 1, 2, 3, 5, 8, 13…). Il faut donc mémoriser deux termes <b>a</b> et <b>b</b>, et les faire avancer ensemble.`) +
      hD(`a ← 0
b ← 1
Pour i de 2 à n faire
   c ← a + b
   a ← b
   b ← c
Fin Pour
Écrire(b)          // Fn (pour n >= 1)`, `a = 0
b = 1
for i in range(2, n + 1):
    c = a + b
    a = b
    b = c
print(b)           # Fn (pour n >= 1)`) +
      hTR(['i', 'c = a + b', 'a', 'b'], [['départ', '', '0', '1'], ['2', '1', '1', '1'], ['3', '2', '1', '2'], ['4', '3', '2', '3'], ['5', '5', '3', '5']]) +
      hP(`Pour n = 5 on trouve F₅ = 5.`),
      'warn', 'الترتيب مهم: c ← a + b أول، بعد a ← b، بعد b ← c. كان قلبتهم تضيع قيمة.'),
    B(`Chercher le premier rang qui vérifie une condition`,
      hP(`On ne connaît pas à l'avance le nombre de tours : on utilise <b>Tant que</b>. Exemple : le plus petit n tel que uₙ ≥ 1000.`) +
      hD(`u ← 2
n ← 0
Tant que (u < 1000) faire
   u ← 3 * u - 1
   n ← n + 1
Fin Tant que
Écrire(n)`, `u = 2
n = 0
while u < 1000:
    u = 3 * u - 1
    n = n + 1
print(n)`) +
      hP(`Les termes sont 2, 5, 14, 41, 122, 365, 1094 : le premier terme ≥ 1000 est u₆ = 1094, donc n = 6. La condition de la boucle est le <b>contraire</b> de ce qu'on cherche (u &lt; 1000 pour chercher u ≥ 1000).`),
      'trick', 'قاعدة|: Tant que يكمّل كي ما وصلناش لما نحبّو. يعني الشرط عكس اللي نبحث عليه: نبحث u ≥ 1000 فنكتب u < 1000.'),
    B(`Somme des termes`,
      hP(`Pour calculer Sₙ = u₀ + u₁ + … + uₙ, on <b>accumule</b> dans une somme en même temps qu'on calcule les termes.`) +
      hD(`u ← 2
s ← u                  // u0
Pour i de 1 à n faire
   u ← 3 * u - 1
   s ← s + u
Fin Pour
Écrire(s)`, `u = 2
s = u                  # u0
for i in range(1, n + 1):
    u = 3 * u - 1
    s = s + u
print(s)`),
      'idea', 'نجمعو u0 قبل الboucle، وفي كل دورة نحسبو الحدّ الجديد ونزيدوه في المجموع.'),
    B(`Suites arithmétiques et géométriques`,
      hP(`Deux suites particulières ont aussi une formule directe :`) +
      hT(['Suite', 'Récurrence', 'Formule directe'], [['Arithmétique de raison r', 'uₙ₊₁ = uₙ + r', 'uₙ = u₀ + n·r'], ['Géométrique de raison q', 'uₙ₊₁ = q·uₙ', 'uₙ = u₀·qⁿ']]) +
      hP(`L'algorithme par récurrence donne le même résultat que la formule : on peut s'en servir pour <b>vérifier</b> sa formule sur quelques valeurs.`) +
      hD(`u ← u0
Pour i de 1 à n faire
   u ← u + r         // suite arithmétique
Fin Pour
// on doit trouver u0 + n * r`, `u = u0
for i in range(1, n + 1):
    u = u + r         # suite arithmétique
# on doit trouver u0 + n * r`),
      'trick', 'اختبر الصيغة المباشرة بالboucle: كان النتيجتين كيف كيف الصيغة صحيحة.'),
    B(`Situations concrètes`,
      hP(`Beaucoup de problèmes se traduisent par une suite : une population qui augmente de 3 % par an (Pₙ₊₁ = 1,03 × Pₙ), un capital placé avec intérêts, un stock qui diminue. La question « en combien d'années ? » demande un <b>Tant que</b>.`) +
      hD(`P ← 1000
n ← 0
Tant que (P < 2000) faire
   P ← P * 1.03
   n ← n + 1
Fin Tant que
Écrire("Années : ", n)`, `P = 1000
n = 0
while P < 2000:
    P = P * 1.03
    n = n + 1
print("Années :", n)       # 24`),
      'idea', 'سؤال "بعد قدّاش من عام؟" معناها Tant que. وسؤال "قدّاش تولّي بعد n عام؟" معناها Pour.'),
    B(`Erreurs fréquentes`,
      hUL(`Mal ordonner les affectations (Fibonacci) et écraser une valeur avant de l'avoir utilisée.`, `Se tromper de nombre de tours : <code>range(1, n + 1)</code> fait <b>n</b> tours.`, `Écrire la condition du <b>Tant que</b> à l'envers.`, `Oublier d'inclure u₀ dans la somme.`, `Utiliser la valeur de n modifiée dans la boucle pour afficher le rang.`),
      'warn', 'قبل الboucle: u هو u0. بعد n دورة: u هو un. اتأكّد من العدد بمثال صغير n=1.'),
  ],
  ex: [
    hX('Débutant', hP(`La suite est définie par u₀ = 2 et uₙ₊₁ = 3uₙ − 1. Lis n puis affiche uₙ.`),
`Algorithme Suite
TDO : n, i, u : Entier
Début
   Lire(n)
   u ← 2
   Pour i de 1 à n faire
      u ← 3 * u - 1
   Fin Pour
   Écrire("u", n, " = ", u)
Fin`,
`n = int(input())
u = 2
for i in range(1, n + 1):
    u = 3 * u - 1
print("u" + str(n), "=", u)`,
      { io: [['3\n', 'u3 = 41'], ['0\n', 'u0 = 2'], ['6\n', 'u6 = 1094']] }),
    hX('Débutant', hP(`Lis n ≥ 1 et affiche les n premiers termes de la suite de Fibonacci (F₀ = 0, F₁ = 1, …).`),
`Algorithme Fibonacci
TDO : n, i, a, b, c : Entier
Début
   Lire(n)
   a ← 0
   b ← 1
   Pour i de 0 à n - 1 faire
      Écrire(a, " ")
      c ← a + b
      a ← b
      b ← c
   Fin Pour
Fin`,
`n = int(input())
a = 0
b = 1
for i in range(n):
    print(a, end=" ")
    c = a + b
    a = b
    b = c
print()`,
      { io: [['8\n', '0 1 1 2 3 5 8 13'], ['1\n', '0'], ['2\n', '0 1']] }),
    hX('Maîtrise', hP(`La suite est définie par u₀ = 1 et uₙ₊₁ = uₙ/2 + 3. Elle se rapproche de 6. Trouve le plus petit rang n tel que |uₙ − 6| &lt; 0,001.`),
`Algorithme Convergence
TDO : n : Entier ; u : Réel
Début
   u ← 1
   n ← 0
   Tant que (abs(u - 6) >= 0.001) faire
      u ← u / 2 + 3
      n ← n + 1
   Fin Tant que
   Écrire("Rang : ", n)
Fin`,
`u = 1
n = 0
while abs(u - 6) >= 0.001:
    u = u / 2 + 3
    n = n + 1
print("Rang :", n)`,
      { io: [['', 'Rang : 13']] }),
    hX('Maîtrise', hP(`Une population de 1 000 habitants augmente de 3 % par an. En combien d'années dépasse-t-elle 2 000 habitants ? Écris le programme de façon générale : lis la population de départ, le taux (en %) et l'objectif.`),
`Algorithme Population
TDO : P, objectif, taux : Réel ; n : Entier
Début
   Lire(P)
   Lire(taux)
   Lire(objectif)
   n ← 0
   Tant que (P < objectif) faire
      P ← P * (1 + taux / 100)
      n ← n + 1
   Fin Tant que
   Écrire("Années : ", n)
Fin`,
`P = float(input())
taux = float(input())
objectif = float(input())
n = 0
while P < objectif:
    P = P * (1 + taux / 100)
    n = n + 1
print("Années :", n)`,
      { io: [['1000\n3\n2000\n', 'Années : 24'], ['1000\n10\n1000\n', 'Années : 0'], ['100\n100\n800\n', 'Années : 3']] }),
  ],
  fiche: F([`Suite par récurrence : premier terme + relation, une variable u suffit`, `Terme de rang n : n tours de boucle à partir de u₀`, `Deux termes précédents : variables a, b, c ; ordre c ← a + b, a ← b, b ← c`, `Premier rang vérifiant une condition : Tant que (condition contraire)`, `Somme : accumuler en calculant ; ne pas oublier u₀`, `Arithmétique : uₙ = u₀ + n·r ; géométrique : uₙ = u₀·qⁿ`], `u ← f(u)  répété n fois`, [`Mauvais ordre des affectations`, `Nombre de tours décalé d'un`, `Condition du Tant que à l'envers`, `Oublier u₀ dans une somme`]),
});

Z('info-approx', {
  title: 'Approximation et optimisation', min: 45,
  blocks: [
    B(`Calculer une valeur approchée`,
      hP(`Beaucoup de nombres (√2, π, e, la solution d'une équation compliquée) ne peuvent pas se calculer exactement avec un nombre fini d'opérations. On calcule une <b>valeur approchée</b> avec une <b>précision</b> ε (epsilon) choisie : par exemple, une erreur inférieure à 0,001.`,
        `Les algorithmes de ce chapitre répètent des calculs de plus en plus précis, et <b>s'arrêtent</b> quand la précision demandée est atteinte (Tant que).`),
      'idea', 'ما نعرفوش القيمة بالضبط؟ نقتربو منها: نعاودو حتى الخطأ يولّي أصغر من ε اللي حددناه.'),
    B(`La dichotomie : résoudre f(x) = 0`,
      hP(`Soit f une fonction <b>continue</b> sur [a, b] avec f(a) et f(b) de <b>signes contraires</b> : alors f s'annule entre a et b. On coupe l'intervalle en deux, on garde la moitié où le signe change, et on recommence jusqu'à ce que sa largeur soit inférieure à ε.`) +
      hD(`Fonction racine (a, b, eps : Réel) : Réel
TDO : m : Réel
Début
   Tant que (b - a > eps) faire
      m ← (a + b) / 2
      Si (f(a) * f(m) <= 0) alors
         b ← m              // la racine est entre a et m
      Sinon
         a ← m              // la racine est entre m et b
      Fin Si
   Fin Tant que
   Retourner (a + b) / 2
Fin`, `def racine(f, a, b, eps):
    while b - a > eps:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m              # la racine est entre a et m
        else:
            a = m              # la racine est entre m et b
    return (a + b) / 2`) +
      hP(`La largeur de l'intervalle est divisée par 2 à chaque tour : après k tours elle vaut (b − a)/2ᵏ.`),
      'trick', 'dichotomie: نقسّم المجال للنص في كل دورة ونبقيو النصف اللي فيه الجذر. ونوقفو كي المجال يولي أصغر من eps.'),
    B(`Exemple : √2`,
      hP(`√2 est la solution positive de f(x) = x² − 2 = 0 ; on la cherche dans [1, 2] car f(1) = −1 &lt; 0 et f(2) = 2 &gt; 0.`) +
      hTR(['Tour', 'a', 'b', 'm', 'f(m)', 'Nouvel intervalle'], [['1', '1', '2', '1,5', '0,25 > 0', '[1 ; 1,5]'], ['2', '1', '1,5', '1,25', '−0,44 < 0', '[1,25 ; 1,5]'], ['3', '1,25', '1,5', '1,375', '−0,11 < 0', '[1,375 ; 1,5]'], ['4', '1,375', '1,5', '1,4375', '0,06 > 0', '[1,375 ; 1,4375]']]) +
      hP(`Chaque tour gagne un bit de précision : après 10 tours, l'erreur est inférieure à 0,001 (car 2⁻¹⁰ ≈ 0,00098).`),
      'idea', 'كل دورة تعطيك رقم زيادة من الدقة. بعد 10 دورات الخطأ أقل من 0,001.'),
    B(`Approcher par une somme`,
      hP(`Certains nombres sont des <b>sommes infinies</b> de termes de plus en plus petits. On additionne les termes tant qu'ils sont supérieurs à ε.`) +
      hUL(`<b>Le nombre e</b> : e = 1 + 1/1! + 1/2! + 1/3! + …`, `<b>π</b> (série de Leibniz) : π/4 = 1 − 1/3 + 1/5 − 1/7 + …`) +
      hD(`s ← 1                 // premier terme 1/0!
terme ← 1
k ← 0
Tant que (terme >= eps) faire
   k ← k + 1
   terme ← terme / k     // 1/k! = (1/(k-1)!) / k
   s ← s + terme
Fin Tant que
Écrire(s)`, `s = 1                 # premier terme 1/0!
terme = 1
k = 0
while terme >= eps:
    k = k + 1
    terme = terme / k     # 1/k! = (1/(k-1)!) / k
    s = s + terme
print(s)                  # proche de 2.718281828`),
      'trick', 'ما نحسبوش factorielle من الصفر كل مرة: الحدّ الجديد = الحدّ القديم ÷ k. أسرع وأدقّ.'),
    B(`Optimisation : trouver un maximum par balayage`,
      hP(`Pour trouver le maximum d'une fonction f sur [a, b], on <b>teste</b> beaucoup de valeurs de x séparées par un petit pas h, et on garde la meilleure. Plus h est petit, plus le résultat est précis, mais plus le calcul est long.`) +
      hD(`xmax ← a
fmax ← f(a)
x ← a
Tant que (x <= b) faire
   Si (f(x) > fmax) alors
      fmax ← f(x)
      xmax ← x
   Fin Si
   x ← x + h
Fin Tant que
Écrire(xmax, fmax)`, `n = int((b - a) / h)
xmax = a
fmax = f(a)
for k in range(n + 1):
    x = a + k * h          # évite l'accumulation d'erreurs
    if f(x) > fmax:
        fmax = f(x)
        xmax = x
print(xmax, fmax)`) +
      hP(`Pour un minimum, on remplace <code>&gt;</code> par <code>&lt;</code>. Pour f(x) = −x² + 4x sur [0, 5], le maximum est 4, atteint en x = 2.`),
      'warn', 'في Python، x = a + k*h أحسن من x = x + h، خاطر الجمع المتكرر لأعداد عشرية يجمّع أخطاء صغيرة.'),
    B(`Précision et choix du pas`,
      hUL(`<b>Ne jamais tester l'égalité de deux réels</b> avec <code>=</code> : à cause des arrondis, 0,1 + 0,2 ≠ 0,3 en machine. On compare avec une tolérance : <code>abs(x - y) &lt; eps</code>.`, `Un pas h <b>trop grand</b> peut manquer le maximum ; un pas <b>trop petit</b> rend le calcul très long.`, `La dichotomie converge vite (un bit par tour) mais exige une fonction <b>continue</b> et un changement de signe.`) +
      hD(`Si (abs(x - y) < eps) alors
   Écrire("égaux à eps près")
Fin Si`, `import math
print(0.1 + 0.2 == 0.3)          # False !
print(abs(0.1 + 0.2 - 0.3) < 1e-9)   # True
print(math.sqrt(2))              # valeur de référence`),
      'warn', 'ما تقارنش عددين عشريين بـ ==. استعمل abs(x - y) < eps.'),
    B(`Erreurs fréquentes`,
      hUL(`Choisir un intervalle de départ où f ne change pas de signe : la dichotomie ne trouve rien.`, `Écrire la condition d'arrêt à l'envers (<code>b - a &lt; eps</code> au lieu de <code>&gt;</code>) : la boucle ne s'exécute pas.`, `Mettre à jour <b>a</b> et <b>b</b> dans le mauvais sens.`, `Boucle infinie avec un epsilon trop petit (0 par exemple).`, `Retourner <code>a</code> ou <code>b</code> au lieu du milieu : l'erreur est un peu plus grande.`),
      'warn', 'قبل ما تبدا: اتأكّد f(a) وf(b) عندهم إشارة مختلفة. وإلا ما فماش جذر في المجال.'),
  ],
  ex: [
    hX('Débutant', hP(`Écris la fonction <code>racine_carree(x, eps)</code> qui retourne une valeur approchée de √x (x &gt; 1) par dichotomie, avec une erreur inférieure à eps. On cherche dans [1, x].`),
`Fonction racine_carree (x, eps : Réel) : Réel
TDO : a, b, m : Réel
Début
   a ← 1
   b ← x
   Tant que (b - a > eps) faire
      m ← (a + b) / 2
      Si (m * m > x) alors
         b ← m                 // la racine est dans [a, m]
      Sinon
         a ← m                 // la racine est dans [m, b]
      Fin Si
   Fin Tant que
   Retourner (a + b) / 2
Fin`,
`def racine_carree(x, eps):
    a = 1
    b = x
    while b - a > eps:
        m = (a + b) / 2
        if m * m > x:
            b = m                 # la racine est dans [a, m]
        else:
            a = m                 # la racine est dans [m, b]
    return (a + b) / 2`,
      { test: `import math
assert abs(racine_carree(2, 0.0001) - math.sqrt(2)) < 0.0001
assert abs(racine_carree(9, 0.0001) - 3) < 0.0001
assert abs(racine_carree(100, 0.001) - 10) < 0.001
print("ok")` }),
    hX('Débutant', hP(`Écris la fonction <code>approx_e(eps)</code> qui retourne une valeur approchée de e en additionnant 1/k! tant que le terme ajouté est supérieur ou égal à eps.`),
`Fonction approx_e (eps : Réel) : Réel
TDO : s, terme : Réel ; k : Entier
Début
   s ← 1
   terme ← 1
   k ← 0
   Tant que (terme >= eps) faire
      k ← k + 1
      terme ← terme / k
      s ← s + terme
   Fin Tant que
   Retourner s
Fin`,
`def approx_e(eps):
    s = 1
    terme = 1
    k = 0
    while terme >= eps:
        k = k + 1
        terme = terme / k
        s = s + terme
    return s`,
      { test: `import math
assert abs(approx_e(1e-8) - math.e) < 1e-7
assert abs(approx_e(0.001) - math.e) < 0.002
print("ok")` }),
    hX('Maîtrise', hP(`Écris la fonction <code>maximum(a, b, h)</code> qui cherche, par balayage avec le pas h, le maximum de f(x) = −x² + 4x sur [a, b]. Elle retourne le couple (xmax, fmax).`),
`Fonction f (x : Réel) : Réel
Début
   Retourner -x * x + 4 * x
Fin

Procédure maximum (a, b, h : Réel ; @xmax, @fmax : Réel)
TDO : k, n : Entier ; x : Réel
Début
   n ← partie_entière((b - a) / h)
   xmax ← a
   fmax ← f(a)
   Pour k de 0 à n faire
      x ← a + k * h
      Si (f(x) > fmax) alors
         fmax ← f(x)
         xmax ← x
      Fin Si
   Fin Pour
Fin`,
`def f(x):
    return -x * x + 4 * x

def maximum(a, b, h):
    n = int((b - a) / h)
    xmax = a
    fmax = f(a)
    for k in range(n + 1):
        x = a + k * h
        if f(x) > fmax:
            fmax = f(x)
            xmax = x
    return xmax, fmax`,
      { test: `xmax, fmax = maximum(0, 5, 0.1)
assert abs(xmax - 2.0) < 1e-9 and abs(fmax - 4.0) < 1e-9
xmax, fmax = maximum(3, 5, 0.5)
assert xmax == 3 and fmax == 3
print("ok")` }),
    hX('Maîtrise', hP(`Écris une fonction <code>zero(a, b, eps)</code> qui trouve par dichotomie une solution de x³ − x − 2 = 0 dans [1, 2] (on a f(1) = −2 &lt; 0 et f(2) = 4 &gt; 0). Vérifie que le résultat est proche de 1,5214.`),
`Fonction f (x : Réel) : Réel
Début
   Retourner x * x * x - x - 2
Fin

Fonction zero (a, b, eps : Réel) : Réel
TDO : m : Réel
Début
   Tant que (b - a > eps) faire
      m ← (a + b) / 2
      Si (f(a) * f(m) <= 0) alors
         b ← m
      Sinon
         a ← m
      Fin Si
   Fin Tant que
   Retourner (a + b) / 2
Fin`,
`def f(x):
    return x ** 3 - x - 2

def zero(a, b, eps):
    while b - a > eps:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return (a + b) / 2`,
      { test: `r = zero(1, 2, 0.0001)
assert abs(f(r)) < 0.001
assert 1.5213 < r < 1.5215
print("ok")` }),
  ],
  fiche: F([`Valeur approchée : on répète jusqu'à atteindre la précision eps`, `Dichotomie : f continue, f(a) et f(b) de signes contraires ; m = (a + b)/2 ; garder la moitié où le signe change`, `Arrêt : b − a ≤ eps ; résultat : (a + b)/2`, `Somme de termes : ajouter tant que terme ≥ eps`, `Optimisation : balayage avec un pas h, garder le meilleur`, `Comparer deux réels : abs(x − y) < eps, jamais =`], `largeur après k tours = (b − a)/2ᵏ`, [`Intervalle de départ sans changement de signe`, `Condition d'arrêt à l'envers`, `Comparer des réels avec =`, `Pas h mal choisi`]),
});

Z('info-fichiers', {
  title: 'Fichiers texte et fichiers d\'enregistrements', min: 45,
  blocks: [
    B(`Pourquoi des fichiers ?`,
      hP(`Les variables disparaissent à la fin du programme. Pour <b>conserver</b> des données (les notes d'une classe, un carnet d'adresses), il faut les écrire dans un <b>fichier</b> sur le disque, et les relire plus tard.`,
        `Il y a deux grandes familles : les fichiers <b>texte</b> (lisibles dans un éditeur : une ligne = une donnée) et les fichiers d'<b>enregistrements</b> (binaires : on y range des fiches complètes).`) +
      hP(`<i>Les noms exacts des instructions de fichiers en algorithmique (ouvrir, lire, écrire, fermer) peuvent varier d'un manuel à l'autre ; la démarche, elle, est toujours la même. Ici on privilégie Python, que tu utilises pour le programme.</i>`),
      'idea', 'الfichier كيما كراس على الdisque: تكتب فيه، تسكّرو، وبعد تفتحو وتقراو، حتى بعد ما يطفى الكمبيوتر.'),
    B(`Ouvrir et fermer : les trois modes`,
      hP(`Toute opération sur un fichier suit trois étapes : <b>ouvrir</b>, <b>lire ou écrire</b>, <b>fermer</b>.`) +
      hT(['Mode', 'Rôle', 'Attention'], [['"r"', 'lecture', 'le fichier doit exister'], ['"w"', 'écriture', '<b>efface</b> le contenu existant'], ['"a"', 'ajout à la fin', 'garde le contenu existant']]) +
      hD(`f ← ouvrir("notes.txt", "écriture")
... lire ou écrire ...
fermer(f)`, `f = open("notes.txt", "w", encoding="utf-8")
# ... lire ou écrire ...
f.close()

# Variante conseillée : la fermeture est automatique
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Sami;15\\n")`, ['Algorithme (démarche)', 'Python']),
      'warn', 'انتبه: المود "w" يمسح كل ما فات في الfichier! كان تحب تزيد من غير ما تمسح، استعمل "a".'),
    B(`Écrire dans un fichier texte`,
      hD(`f ← ouvrir("notes.txt", "écriture")
Pour i de 0 à n - 1 faire
   ecrire_ligne(f, noms[i] + ";" + convch(notes[i]))
Fin Pour
fermer(f)`, `f = open("notes.txt", "w", encoding="utf-8")
for i in range(n):
    f.write(noms[i] + ";" + str(notes[i]) + "\\n")
f.close()`, ['Algorithme (démarche)', 'Python']) +
      hP(`Avec <code>write</code>, il faut ajouter soi-même <b>\\n</b> (retour à la ligne) à la fin de chaque donnée. Le fichier obtenu contient par exemple :`) +
      hC(`Aya;15
Sami;12
Nour;17`),
      'trick', 'f.write ما تزيدش سطر جديد وحدها: لازم تكتب "\\n" في الآخر كل مرة.'),
    B(`Lire un fichier texte`,
      hP(`On lit le fichier <b>ligne par ligne</b>. Chaque ligne se termine par <b>\\n</b> qu'on enlève avec <code>strip()</code>, puis on découpe avec <code>split(";")</code> pour séparer les champs.`) +
      hD(`f ← ouvrir("notes.txt", "lecture")
Tant que (non fin_fichier(f)) faire
   ligne ← lire_ligne(f)
   // séparer nom et note selon ";"
Fin Tant que
fermer(f)`, `f = open("notes.txt", "r", encoding="utf-8")
for ligne in f:
    morceaux = ligne.strip().split(";")
    nom = morceaux[0]
    note = float(morceaux[1])
    print(nom, note)
f.close()

# lire tout le fichier d'un coup
with open("notes.txt", encoding="utf-8") as f:
    texte = f.read()`, ['Algorithme (démarche)', 'Python']) +
      hP(`Si le fichier n'existe pas, Python lève une erreur <code>FileNotFoundError</code> : on peut l'intercepter avec <code>try … except FileNotFoundError:</code>.`),
      'trick', 'strip() يحذف \\n متاع الآخر، وsplit(";") يفرّق الاسم على النقطة. زوج مهمّين برشا.'),
    B(`Exemple complet : la moyenne d'un fichier de notes`,
      hD(`f ← ouvrir("notes.txt", "lecture")
s ← 0
nb ← 0
Tant que (non fin_fichier(f)) faire
   ligne ← lire_ligne(f)
   s ← s + note de la ligne
   nb ← nb + 1
Fin Tant que
fermer(f)
Écrire(s / nb)`, `def moyenne_fichier(nom):
    s = 0
    nb = 0
    f = open(nom, "r", encoding="utf-8")
    for ligne in f:
        morceaux = ligne.strip().split(";")
        s = s + float(morceaux[1])
        nb = nb + 1
    f.close()
    return s / nb`, ['Algorithme (démarche)', 'Python']),
      'idea', 'نفس الجمع متاع الboucle: s و nb، أما القيم تجي من الfichier موش من الclavier.'),
    B(`Fichiers d'enregistrements : pickle`,
      hP(`Pour conserver des <b>fiches entières</b> (dictionnaires), on utilise un fichier <b>binaire</b> avec le module <code>pickle</code> : <code>pickle.dump(objet, f)</code> écrit un objet, <code>pickle.load(f)</code> en lit un. Les modes deviennent <b>"wb"</b>, <b>"ab"</b> et <b>"rb"</b>.`) +
      hD(`f ← ouvrir("eleves.dat", "écriture binaire")
ecrire(f, e)               // une fiche
fermer(f)

f ← ouvrir("eleves.dat", "lecture binaire")
Tant que (non fin_fichier(f)) faire
   lire(f, e)
   afficher(e)
Fin Tant que`, `import pickle

e = {"nom": "Sami", "moy": 14.5}
f = open("eleves.dat", "wb")
pickle.dump(e, f)                  # écrit une fiche
f.close()

f = open("eleves.dat", "rb")
try:
    while True:
        e = pickle.load(f)         # lit la fiche suivante
        print(e["nom"], e["moy"])
except EOFError:                   # plus de fiche à lire
    pass
f.close()`, ['Algorithme (démarche)', 'Python']) +
      hP(`En Python, la fin du fichier est signalée par l'exception <code>EOFError</code>. Pour <b>ajouter</b> une fiche sans effacer les précédentes, on ouvre en mode <b>"ab"</b>.`),
      'trick', 'pickle.dump يكتب فيشة، pickle.load يقراها. كي يوصل الآخر Python يعطي EOFError ونستعملوها باش نوقفو.'),
    B(`Erreurs fréquentes`,
      hUL(`Oublier de <b>fermer</b> le fichier : les données écrites peuvent ne pas être enregistrées.`, `Utiliser <b>"w"</b> à la place de <b>"a"</b> et effacer les anciennes données.`, `Oublier <code>strip()</code> : le <code>\\n</code> reste collé à la dernière donnée (et fait échouer la conversion en nombre si la ligne est vide).`, `Oublier <code>\\n</code> à l'écriture : toutes les données se retrouvent sur une seule ligne.`, `Mélanger texte et binaire : un fichier écrit avec pickle doit être lu avec <b>"rb"</b>.`, `Ne pas mettre <code>encoding="utf-8"</code> et perdre les accents.`),
      'warn', 'القاعدة: فتح → خدمة → سكّر. ونتأكّد من المود: "w" يمسح، "a" يزيد، "r" يقرا.'),
  ],
  ex: [
    hX('Débutant', hP(`Écris la fonction <code>ecrire_noms(liste, nom_fichier)</code> qui enregistre chaque nom de la liste sur une ligne du fichier.`),
`Procédure ecrire_noms (L : Tab ; n : Entier ; nom_fichier : Chaîne)
TDO : f : Fichier ; i : Entier
Début
   f ← ouvrir(nom_fichier, "écriture")
   Pour i de 0 à n - 1 faire
      ecrire_ligne(f, L[i])
   Fin Pour
   fermer(f)
Fin`,
`def ecrire_noms(liste, nom_fichier):
    f = open(nom_fichier, "w", encoding="utf-8")
    for nom in liste:
        f.write(nom + "\\n")
    f.close()`,
      { test: `ecrire_noms(["Aya", "Sami", "Nour"], "noms.txt")
f = open("noms.txt", encoding="utf-8")
assert f.read() == "Aya\\nSami\\nNour\\n"
f.close()
ecrire_noms(["Zied"], "noms.txt")
assert open("noms.txt", encoding="utf-8").read() == "Zied\\n"
print("ok")` }),
    hX('Débutant', hP(`Écris la fonction <code>nb_lignes(nom)</code> qui retourne le nombre de lignes d'un fichier texte, et <code>nb_mots(nom)</code> qui retourne le nombre de mots (séparés par des espaces).`),
`Fonction nb_lignes (nom : Chaîne) : Entier
TDO : f : Fichier ; c : Entier
Début
   f ← ouvrir(nom, "lecture")
   c ← 0
   Tant que (non fin_fichier(f)) faire
      lire_ligne(f)
      c ← c + 1
   Fin Tant que
   fermer(f)
   Retourner c
Fin
// nb_mots : même parcours, on ajoute le nombre de mots de chaque ligne`,
`def nb_lignes(nom):
    f = open(nom, "r", encoding="utf-8")
    c = 0
    for ligne in f:
        c = c + 1
    f.close()
    return c

def nb_mots(nom):
    f = open(nom, "r", encoding="utf-8")
    c = 0
    for ligne in f:
        c = c + len(ligne.split())
    f.close()
    return c`,
      { test: `f = open("t.txt", "w", encoding="utf-8")
f.write("un deux trois\\nquatre cinq\\n\\nsix\\n")
f.close()
assert nb_lignes("t.txt") == 4
assert nb_mots("t.txt") == 6
print("ok")` }),
    hX('Maîtrise', hP(`Un fichier contient une ligne « nom;note » par élève. Écris la fonction <code>moyenne_fichier(nom)</code> qui retourne la moyenne des notes, et la fonction <code>meilleur_fichier(nom)</code> qui retourne le couple (nom, note) du meilleur élève.`),
`Fonction moyenne_fichier (nom : Chaîne) : Réel
TDO : f : Fichier ; s : Réel ; nb : Entier ; ligne : Chaîne
Début
   f ← ouvrir(nom, "lecture")
   s ← 0
   nb ← 0
   Tant que (non fin_fichier(f)) faire
      ligne ← lire_ligne(f)
      s ← s + valeur(partie après ";" de ligne)
      nb ← nb + 1
   Fin Tant que
   fermer(f)
   Retourner s / nb
Fin`,
`def moyenne_fichier(nom):
    f = open(nom, "r", encoding="utf-8")
    s = 0
    nb = 0
    for ligne in f:
        morceaux = ligne.strip().split(";")
        s = s + float(morceaux[1])
        nb = nb + 1
    f.close()
    return s / nb

def meilleur_fichier(nom):
    f = open(nom, "r", encoding="utf-8")
    meilleur_nom = ""
    meilleure_note = -1
    for ligne in f:
        morceaux = ligne.strip().split(";")
        note = float(morceaux[1])
        if note > meilleure_note:
            meilleure_note = note
            meilleur_nom = morceaux[0]
    f.close()
    return meilleur_nom, meilleure_note`,
      { test: `f = open("notes.txt", "w", encoding="utf-8")
f.write("Aya;15\\nSami;12\\nNour;18\\n")
f.close()
assert moyenne_fichier("notes.txt") == 15.0
assert meilleur_fichier("notes.txt") == ("Nour", 18.0)
print("ok")` }),
    hX('Maîtrise', hP(`Écris les fonctions <code>ajouter(fiche, nom)</code> qui ajoute une fiche (dictionnaire) à la fin d'un fichier d'enregistrements, et <code>charger(nom)</code> qui retourne la liste de toutes les fiches du fichier.`),
`Procédure ajouter (e : Eleve ; nom : Chaîne)
TDO : f : Fichier
Début
   f ← ouvrir(nom, "ajout binaire")
   ecrire(f, e)
   fermer(f)
Fin

Fonction charger (nom : Chaîne) : Tab
TDO : f : Fichier ; T : Tab ; e : Eleve ; k : Entier
Début
   f ← ouvrir(nom, "lecture binaire")
   k ← 0
   Tant que (non fin_fichier(f)) faire
      lire(f, e)
      T[k] ← e
      k ← k + 1
   Fin Tant que
   fermer(f)
   Retourner T
Fin`,
`import pickle

def ajouter(fiche, nom):
    f = open(nom, "ab")                # "ab" : ajout sans effacer
    pickle.dump(fiche, f)
    f.close()

def charger(nom):
    fiches = []
    f = open(nom, "rb")
    try:
        while True:
            fiches.append(pickle.load(f))
    except EOFError:                   # plus de fiche à lire
        pass
    f.close()
    return fiches`,
      { test: `ajouter({"nom": "Aya", "moy": 15}, "eleves.dat")
ajouter({"nom": "Sami", "moy": 12.5}, "eleves.dat")
L = charger("eleves.dat")
assert len(L) == 2
assert L[0]["nom"] == "Aya" and L[1]["moy"] == 12.5
ajouter({"nom": "Nour", "moy": 18}, "eleves.dat")
assert len(charger("eleves.dat")) == 3
print("ok")` }),
  ],
  fiche: F([`Ouvrir → lire ou écrire → fermer`, `Modes : "r" lecture, "w" écriture (efface), "a" ajout`, `Écrire du texte : f.write(texte + "\\n")`, `Lire : for ligne in f ; ligne.strip().split(";")`, `Fichier d'enregistrements : pickle.dump / pickle.load, modes "wb", "ab", "rb"`, `Fin de fichier binaire : exception EOFError`, `Toujours fermer (ou utiliser with)`], `f = open(nom, mode, encoding="utf-8")`, [`Oublier de fermer`, `"w" au lieu de "a"`, `Oublier strip() ou \\n`, `Lire un fichier pickle sans "rb"`]),
});

Z('info-qt', {
  title: 'Interfaces graphiques avec Qt Designer', min: 45,
  blocks: [
    B(`Programme console et interface graphique`,
      hP(`Jusqu'ici, nos programmes dialoguent avec <code>input()</code> et <code>print()</code> dans une console. Une <b>interface graphique</b> (GUI) offre des fenêtres avec des champs de saisie, des boutons et des zones d'affichage. En Python, on utilise la bibliothèque <b>PyQt5</b>, et l'outil <b>Qt Designer</b> permet de <b>dessiner la fenêtre à la souris</b> sans écrire de code pour la disposition.`,
        `Qt Designer enregistre le dessin dans un fichier <b>.ui</b>. Le programme Python <b>charge</b> ce fichier, puis relie chaque bouton à une fonction.`),
      'idea', 'Qt Designer كيما أداة رسم: ترسم الشاشة بالجرّ والإفلات. والكود تكتبو بعد باش تعطي حياة للأزرار.'),
    B(`La démarche en cinq étapes`,
      hOL(`<b>Dessiner</b> la fenêtre dans Qt Designer : glisser des widgets (étiquettes, champs, boutons).`, `<b>Nommer</b> chaque widget utile (propriété <code>objectName</code>) : par exemple <code>leNombre</code>, <code>btCalculer</code>, <code>lbResultat</code>.`, `<b>Enregistrer</b> le fichier, par exemple <code>fenetre.ui</code>, dans le dossier du programme.`, `<b>Charger</b> le fichier en Python avec <code>uic.loadUi</code>.`, `<b>Relier</b> chaque événement (clic d'un bouton) à une fonction avec <code>connect</code>.`),
      'trick', 'الإسم (objectName) هو اللي تستعملو في Python. اختارو واضح: leNombre للحقل، btCalculer للزر، lbResultat للنتيجة.'),
    B(`Les widgets de base`,
      hT(['Widget', 'Rôle', 'Lire / écrire en Python'], [
        ['<code>QLabel</code>', 'afficher un texte', '<code>lb.setText("…")</code>'],
        ['<code>QLineEdit</code>', 'saisir une ligne de texte', '<code>le.text()</code> lit, <code>le.setText("…")</code> écrit'],
        ['<code>QPushButton</code>', 'bouton', 'signal <code>clicked</code>'],
        ['<code>QSpinBox</code>', 'nombre entier', '<code>sb.value()</code>'],
        ['<code>QComboBox</code>', 'liste déroulante', '<code>cb.currentText()</code>'],
        ['<code>QListWidget</code>', 'liste d\'éléments', '<code>addItem</code>, <code>count()</code>, <code>clear()</code>'],
      ]) +
      hP(`<b>Attention :</b> <code>text()</code> renvoie toujours une <b>chaîne</b>. Pour calculer, on convertit avec <code>int(...)</code> ou <code>float(...)</code>.`),
      'warn', 'text() يرجّع نص دايما. باش تحسب لازم int() ولا float(). وللعرض: setText(str(نتيجة)).'),
    B(`Le squelette d'un programme`,
      hP(`Voici la structure à connaître : la classe <code>Fenetre</code> charge le fichier .ui, relie le bouton à une méthode, et le programme principal affiche la fenêtre.`) +
      hC(`import sys
from PyQt5 import QtWidgets, uic

class Fenetre(QtWidgets.QMainWindow):
    def __init__(self):
        super().__init__()
        uic.loadUi("fenetre.ui", self)             # charge le dessin
        self.btCalculer.clicked.connect(self.calculer)   # relie le bouton

    def calculer(self):
        n = int(self.leNombre.text())              # lit le champ
        self.lbResultat.setText(str(n * 2))        # affiche le résultat

app = QtWidgets.QApplication(sys.argv)
f = Fenetre()
f.show()
sys.exit(app.exec_())`) +
      hP(`Chaque widget nommé dans Qt Designer devient un <b>attribut</b> de <code>self</code> : <code>self.leNombre</code>, <code>self.btCalculer</code>…`),
      'idea', 'self.leNombre هو الحقل اللي سمّيتو leNombre في Qt Designer. الإسم لازم يكون نفسو بالضبط.'),
    B(`Signaux et slots : réagir à un clic`,
      hP(`Un widget émet un <b>signal</b> quand l'utilisateur agit dessus (<code>clicked</code> pour un bouton). On relie ce signal à une fonction (un <b>slot</b>) avec <code>connect</code>. <b>Attention : sans parenthèses</b> : on donne la fonction, on ne l'appelle pas.`) +
      hC(`self.btCalculer.clicked.connect(self.calculer)     # correct
# self.btCalculer.clicked.connect(self.calculer())  # FAUX : appelle tout de suite`) +
      hP(`Quand l'utilisateur clique, Qt appelle automatiquement <code>self.calculer()</code>.`),
      'warn', 'connect(self.calculer) بلا أقواس. كان تكتب calculer() تتنفّذ في الحين وقت التشغيل موش وقت الكليك.'),
    B(`Gérer les erreurs de saisie`,
      hP(`Si l'utilisateur laisse le champ vide ou écrit « abc », <code>int(...)</code> déclenche une erreur et la fenêtre se bloque. On protège la conversion avec <code>try / except</code> et on affiche un message avec <code>QMessageBox</code>.`) +
      hC(`def calculer(self):
    try:
        n = int(self.leNombre.text())
    except ValueError:
        QtWidgets.QMessageBox.warning(self, "Erreur", "Entre un nombre entier.")
        return
    self.lbResultat.setText(str(n * 2))`) +
      hP(`<code>return</code> arrête la méthode après le message : on ne continue pas avec une valeur invalide.`),
      'trick', 'try/except ValueError تحمي البرنامج كي المستعمل يكتب حروف. ومع QMessageBox تعطيه رسالة واضحة.'),
    B(`Exemple complet : nombre premier`,
      hP(`On réutilise la fonction <code>premier</code> du chapitre sur l'arithmétique : l'interface sert seulement de <b>façade</b>. C'est une bonne pratique de garder le calcul dans une fonction indépendante de l'interface.`) +
      hC(`def premier(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i = i + 1
    return True

class Fenetre(QtWidgets.QMainWindow):
    def __init__(self):
        super().__init__()
        uic.loadUi("premier.ui", self)
        self.btTester.clicked.connect(self.tester)

    def tester(self):
        try:
            n = int(self.leN.text())
        except ValueError:
            self.lbRes.setText("Entre un entier")
            return
        if premier(n):
            self.lbRes.setText(str(n) + " est premier")
        else:
            self.lbRes.setText(str(n) + " n'est pas premier")`),
      'idea', 'الحساب في fonction مستقلّة، والواجهة كان واجهة. هكا تنجم تختبر الfonction من غير ما تفتح الشاشة.'),
    B(`Erreurs fréquentes`,
      hUL(`<b>Nom différent</b> entre Qt Designer et le code : <code>AttributeError: ... has no attribute 'leNombre'</code>.`, `Oublier de convertir le texte avec <code>int()</code> ou <code>float()</code>.`, `Écrire <code>connect(self.calculer())</code> avec parenthèses.`, `Oublier <code>super().__init__()</code> avant <code>uic.loadUi</code>.`, `Mettre le fichier .ui dans un autre dossier que le programme (ou lancer le programme depuis un autre dossier).`, `Ne pas gérer le champ vide.`),
      'warn', 'أغلب الأغلاط في Qt: إسم الwidget مختلف، نسيان int()، أو fichier .ui في دوسي آخر. راجعهم بالترتيب.'),
  ],
  ex: [
    hX('Débutant', hP(`Crée une fenêtre pour <b>additionner deux nombres</b> : deux champs de saisie, un bouton « Additionner » et une étiquette de résultat.`),
`Conception dans Qt Designer
   QLineEdit   objectName : leA          (premier nombre)
   QLineEdit   objectName : leB          (deuxième nombre)
   QPushButton objectName : btAdditionner  (texte : Additionner)
   QLabel      objectName : lbResultat   (résultat)
Fichier : addition.ui

Événement
   clic sur btAdditionner  →  méthode additionner()

Méthode additionner()
   lire leA et leB, les convertir en entiers
   afficher leur somme dans lbResultat`,
`import sys
from PyQt5 import QtWidgets, uic

class Fenetre(QtWidgets.QMainWindow):
    def __init__(self):
        super().__init__()
        uic.loadUi("addition.ui", self)
        self.btAdditionner.clicked.connect(self.additionner)

    def additionner(self):
        try:
            a = int(self.leA.text())
            b = int(self.leB.text())
        except ValueError:
            self.lbResultat.setText("Entre deux entiers")
            return
        self.lbResultat.setText("Somme = " + str(a + b))

app = QtWidgets.QApplication(sys.argv)
f = Fenetre()
f.show()
sys.exit(app.exec_())`,
      { t1: 'Conception', t2: 'Python (PyQt5)', check: 'compile' }),
    hX('Débutant', hP(`Crée un <b>convertisseur de températures</b> : l'utilisateur saisit des degrés Celsius, le bouton affiche l'équivalent en Fahrenheit (F = C × 9 / 5 + 32).`),
`Conception dans Qt Designer
   QLineEdit   objectName : leCelsius
   QPushButton objectName : btConvertir
   QLabel      objectName : lbFahrenheit
Fichier : temperature.ui

Événement
   clic sur btConvertir  →  méthode convertir()

Méthode convertir()
   c ← valeur réelle de leCelsius
   f ← c * 9 / 5 + 32
   afficher f dans lbFahrenheit`,
`import sys
from PyQt5 import QtWidgets, uic

class Fenetre(QtWidgets.QMainWindow):
    def __init__(self):
        super().__init__()
        uic.loadUi("temperature.ui", self)
        self.btConvertir.clicked.connect(self.convertir)

    def convertir(self):
        try:
            c = float(self.leCelsius.text())
        except ValueError:
            self.lbFahrenheit.setText("Entre un nombre")
            return
        f = c * 9 / 5 + 32
        self.lbFahrenheit.setText(str(f) + " °F")

app = QtWidgets.QApplication(sys.argv)
fen = Fenetre()
fen.show()
sys.exit(app.exec_())`,
      { t1: 'Conception', t2: 'Python (PyQt5)', check: 'compile' }),
    hX('Maîtrise', hP(`Crée une fenêtre qui teste si un nombre est <b>premier</b> : un champ de saisie, un bouton « Tester » et une étiquette qui affiche « n est premier » ou « n n'est pas premier ». Gère le cas où la saisie n'est pas un entier.`),
`Conception dans Qt Designer
   QLineEdit   objectName : leN
   QPushButton objectName : btTester
   QLabel      objectName : lbRes
Fichier : premier.ui

Fonction premier (n : Entier) : Booléen   (voir le chapitre arithmétique)

Méthode tester()
   Si la saisie n'est pas un entier
      afficher "Entre un entier" et sortir
   Si premier(n) alors afficher "n est premier"
   Sinon afficher "n n'est pas premier"`,
`import sys
from PyQt5 import QtWidgets, uic

def premier(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i = i + 1
    return True

class Fenetre(QtWidgets.QMainWindow):
    def __init__(self):
        super().__init__()
        uic.loadUi("premier.ui", self)
        self.btTester.clicked.connect(self.tester)

    def tester(self):
        try:
            n = int(self.leN.text())
        except ValueError:
            self.lbRes.setText("Entre un entier")
            return
        if premier(n):
            self.lbRes.setText(str(n) + " est premier")
        else:
            self.lbRes.setText(str(n) + " n'est pas premier")

app = QtWidgets.QApplication(sys.argv)
f = Fenetre()
f.show()
sys.exit(app.exec_())`,
      { t1: 'Conception', t2: 'Python (PyQt5)', check: 'compile' }),
    hX('Maîtrise', hP(`Crée une fenêtre de <b>gestion d'une liste de noms</b> : un champ de saisie, un bouton « Ajouter » qui ajoute le nom à une liste affichée (sans ajouter un nom vide), un bouton « Vider » qui efface la liste, et une étiquette qui affiche le nombre de noms.`),
`Conception dans Qt Designer
   QLineEdit   objectName : leNom
   QPushButton objectName : btAjouter
   QPushButton objectName : btVider
   QListWidget objectName : liste
   QLabel      objectName : lbNombre
Fichier : noms.ui

Événements
   btAjouter → ajouter()    btVider → vider()

ajouter() : si le champ n'est pas vide
               ajouter le nom à la liste, vider le champ, mettre à jour le compteur
vider()   : effacer la liste, mettre le compteur à 0`,
`import sys
from PyQt5 import QtWidgets, uic

class Fenetre(QtWidgets.QMainWindow):
    def __init__(self):
        super().__init__()
        uic.loadUi("noms.ui", self)
        self.btAjouter.clicked.connect(self.ajouter)
        self.btVider.clicked.connect(self.vider)

    def maj_compteur(self):
        self.lbNombre.setText("Nombre de noms : " + str(self.liste.count()))

    def ajouter(self):
        nom = self.leNom.text().strip()
        if nom == "":
            return                          # on n'ajoute pas un nom vide
        self.liste.addItem(nom)
        self.leNom.clear()
        self.maj_compteur()

    def vider(self):
        self.liste.clear()
        self.maj_compteur()

app = QtWidgets.QApplication(sys.argv)
f = Fenetre()
f.show()
sys.exit(app.exec_())`,
      { t1: 'Conception', t2: 'Python (PyQt5)', check: 'compile' }),
  ],
  fiche: F([`Qt Designer dessine la fenêtre et crée un fichier .ui`, `Chaque widget utile reçoit un objectName (leX, btX, lbX)`, `uic.loadUi("fichier.ui", self) charge la fenêtre`, `Relier : widget.clicked.connect(self.methode) (sans parenthèses)`, `Lire un champ : text() (toujours une chaîne) ; écrire : setText(str(valeur))`, `Protéger les conversions : try / except ValueError + QMessageBox`, `Garder les calculs dans des fonctions séparées`], `self.bouton.clicked.connect(self.methode)`, [`Nom du widget différent du code`, `Oublier int() ou float()`, `connect(self.methode()) avec parenthèses`, `Fichier .ui dans un autre dossier`]),
});

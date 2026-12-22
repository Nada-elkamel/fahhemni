Z('info-enreg', {
  title: 'Enregistrements et tableaux d\'enregistrements', min: 40,
  blocks: [
    B(`Pourquoi un enregistrement ?`,
      hP(`Un tableau regroupe des valeurs du <b>même type</b>. Mais une fiche d'élève contient des informations de <b>types différents</b> : un nom (chaîne), une moyenne (réel), une classe (chaîne), un âge (entier). On les regroupe dans un <b>enregistrement</b>, composé de plusieurs <b>champs</b>, chacun avec son nom et son type.`),
      'idea', 'التابلو: عناصرو كلهم نفس النوع. الenregistrement كيما بطاقة تلميذ: فيها اسم ومعدّل وقسم، أنواع مختلفة.'),
    B(`Définir un type enregistrement`,
      hP(`On définit d'abord le <b>type</b> (le modèle de la fiche) dans le TDNT, puis on déclare des variables de ce type. On accède à un champ avec un <b>point</b> : <code>e.nom</code>. En Python, on peut représenter un enregistrement par un <b>dictionnaire</b> (clé → valeur).`) +
      hD(`TDNT :
   Eleve = Enregistrement
      nom : Chaîne
      moy : Réel
      classe : Chaîne
   Fin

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
      hD(`TDNT :
   Tab = tableau de 30 Eleve
TDO :
   T : Tab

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
   Produit = Enregistrement
      nom : Chaîne
      prix : Réel
      qte : Entier
   Fin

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
  fiche: F([`Enregistrement : plusieurs champs de types différents`, `Nom = Enregistrement … Fin Nom (dans le TDNT)`, `Accès à un champ : variable.champ ; Python : dictionnaire e["champ"]`, `Tableau d'enregistrements : T[i].champ`, `Parcours : comparer ou cumuler un champ`, `Trier selon un champ en échangeant les fiches entières`], `T[i].champ   /   T[i]["champ"]`, [`T.nom[i] au lieu de T[i].nom`, `Échanger un seul champ en triant`, `Oublier de définir le type`, `Croire que e = T[0] fait une copie en Python`]),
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
    B(`L'ordre de récurrence`,
      hP(`L'<b>ordre</b> d'une récurrence est le nombre de termes précédents dont on a besoin. Il faut connaître <b>autant de premiers termes que l'ordre</b> : U₀ pour l'ordre 1 ; U₀ et U₁ pour l'ordre 2.`) +
      hT(['Exemple', 'Formule', 'Ordre', 'Variables'], [
        ['Somme des carrés', 'S₀ = 0 ; Sᵢ = Sᵢ₋₁ + i²', '1', 'une variable <code>s</code>'],
        ['Factorielle', 'F₀ = 1 ; Fᵢ = Fᵢ₋₁ × i', '1', 'une variable <code>p</code>'],
        ['Fibonacci', 'F₀ = 0 ; F₁ = 1 ; Fₙ = Fₙ₋₁ + Fₙ₋₂', '2', 'deux variables <code>a</code>, <code>b</code> (+ <code>c</code>)'],
        ['Tribonacci', 'T₀ = 0 ; T₁ = 0 ; T₂ = 1 ; Tₙ = Tₙ₋₁ + Tₙ₋₂ + Tₙ₋₃', '3', 'un <b>tableau</b> des 3 derniers termes'],
      ]) +
      hDF(`Fonction tribonacci (n : Entier) : Entier
TDO : t : Tab ; i, nouveau : Entier
Début
   t[0] ← 0
   t[1] ← 0
   t[2] ← 1
   Si n < 3 alors
      Retourner t[n]
   Fin Si
   Pour i de 3 à n faire
      nouveau ← t[0] + t[1] + t[2]
      t[0] ← t[1]
      t[1] ← t[2]
      t[2] ← nouveau
   Fin Pour
   Retourner t[2]
Fin`, `def tribonacci(n):
    t = [0, 0, 1]
    if n < 3:
        return t[n]
    for i in range(3, n + 1):
        nouveau = t[0] + t[1] + t[2]
        t[0] = t[1]
        t[1] = t[2]
        t[2] = nouveau
    return t[2]`) +
      hP(`Les premiers termes : ` + hEx('[tribonacci(n) for n in range(10)]', '[0, 0, 1, 1, 2, 4, 7, 13, 24, 44]', 'def tribonacci(n):\n    t = [0, 0, 1]\n    if n < 3:\n        return t[n]\n    for i in range(3, n + 1):\n        nouveau = t[0] + t[1] + t[2]\n        t[0] = t[1]\n        t[1] = t[2]\n        t[2] = nouveau\n    return t[2]') + `. Ordre 1 : une variable ; ordre 2 : deux variables qu'on décale ; ordre k ≥ 3 : un tableau.`),
      'idea', 'الordre هو قدّاش من حدّ قبل نحتاج. ordre 1: متغيّر وحدة. ordre 2: جوج متغيّرات. ordre 3 وأكثر: تابلو.'),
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
      hT(['Fichier texte', 'Fichier d\'enregistrements (typé)'], [['des lignes de caractères', 'des valeurs d\'un même type (entiers, chaînes, enregistrements…)'], ['lisible avec n\'importe quel éditeur (Bloc-notes)', 'lisible seulement par un programme qui connaît sa structure (module <code>pickle</code>)'], ['<code>phrases.txt</code>, <code>nombres.txt</code>', '<code>eleves.dat</code>, <code>stock.dat</code>'], ['<code>open(…, "r" / "w" / "a")</code>', '<code>open(…, "rb" / "wb" / "ab")</code> + <code>pickle</code>']]),
      'idea', 'الfichier كيما كراس على الdisque: تكتب فيه، تسكّرو، وبعد تفتحو وتقراو، حتى بعد ما يطفى الكمبيوتر.'),
    B(`Les instructions en algorithmique`,
      hP(`Le <b>nom physique</b> est le nom du fichier sur le disque (<code>"C:\\3SI\\eleve.txt"</code>) ; le <b>nom logique</b> est la variable qui le représente dans le programme (<code>f</code>). <b>Ouvrir</b> relie les deux et choisit le mode. Déclaration dans le TDO : <code>f : Fichier texte</code>. Pour un fichier d'enregistrements, on déclare d'abord le type dans le TDNT : <code>Fich = Fichier de Eleve</code>, puis <code>f : Fich</code>.`) +
      hT(['Opération', 'Algorithmique', 'Python'], [
        ['Ouvrir', hCode('Ouvrir("eleve.txt", f, "r")'), hCode('f = open("eleve.txt", "r")')],
        ['Écrire une chaîne', hCode('Ecrire(f, ch)'), hCode('f.write(ch)')],
        ['Écrire une ligne', hCode('Ecrire_nl(f, ch)'), hCode('f.write(ch + "\\n")')],
        ['Lire une ligne', hCode('Lire_Ligne(f, ch)'), hCode('ch = f.readline()')],
        ['Lire tout le fichier', hCode('Lire(f, ch)'), hCode('ch = f.read()')],
        ['Fin du fichier ?', hCode('Fin_Fichier(f)'), 'la ligne lue est vide : <code>ch == ""</code>'],
        ['Fermer', hCode('Fermer(f)'), hCode('f.close()')],
      ]) +
      hUL('<b>Modes</b> : <code>"r"</code> lecture, <code>"w"</code> écriture (crée le fichier, <b>efface</b> l\'ancien contenu), <code>"a"</code> ajout à la fin ; avec un <code>b</code> (<code>"rb"</code>, <code>"wb"</code>, <code>"ab"</code>) pour un fichier d\'enregistrements.', '<b>Paramètre fichier</b> : <code>@f</code> quand le sous-programme écrit dans le fichier (création, ajout, mise à jour) ; <code>f</code> sans @ quand il ne fait que le lire. Une fonction reçoit toujours f sans @.', '<code>readline()</code> garde le retour à la ligne <code>"\\n"</code> : on l\'enlève avec <code>strip()</code>. <code>write</code> n\'écrit que des chaînes : un nombre s\'écrit <code>str(x)</code> et se relit avec <code>int(ligne)</code>.'),
      'trick', 'الأوامر في الخوارزمية: Ouvrir، Ecrire، Ecrire_nl، Lire_Ligne، Fin_Fichier، Fermer. كل مرة نفتح الfichier نعطيوه إسم منطقي (f) وmode: "r" نقرا، "w" نكتب (يمسح)، "a" نزيد.'),
    B(`Ouvrir et fermer : les trois modes`,
      hP(`Toute opération sur un fichier suit trois étapes : <b>ouvrir</b>, <b>lire ou écrire</b>, <b>fermer</b>.`) +
      hT(['Mode', 'Rôle', 'Attention'], [['"r"', 'lecture', 'le fichier doit exister'], ['"w"', 'écriture', '<b>efface</b> le contenu existant'], ['"a"', 'ajout à la fin', 'garde le contenu existant']]) +
      hD(`Ouvrir("notes.txt", f, "w")
... lire ou écrire ...
Fermer(f)`, `f = open("notes.txt", "w", encoding="utf-8")
# ... lire ou écrire ...
f.close()

# Variante conseillée : la fermeture est automatique
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Sami;15\\n")`, ['Algorithme (démarche)', 'Python']),
      'warn', 'انتبه: المود "w" يمسح كل ما فات في الfichier! كان تحب تزيد من غير ما تمسح، استعمل "a".'),
    B(`Écrire dans un fichier texte`,
      hD(`Ouvrir("notes.txt", f, "w")
Pour i de 0 à n - 1 faire
   Ecrire_nl(f, noms[i] + ";" + convch(notes[i]))
Fin Pour
Fermer(f)`, `f = open("notes.txt", "w", encoding="utf-8")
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
      hD(`Ouvrir("notes.txt", f, "r")
Tant que (non Fin_Fichier(f)) faire
   Lire_Ligne(f, ligne)
   // séparer nom et note selon ";"
Fin Tant que
Fermer(f)`, `f = open("notes.txt", "r", encoding="utf-8")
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
      hD(`Ouvrir("notes.txt", f, "r")
s ← 0
nb ← 0
Tant que (non Fin_Fichier(f)) faire
   Lire_Ligne(f, ligne)
   s ← s + note de la ligne
   nb ← nb + 1
Fin Tant que
Fermer(f)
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
      hD(`Ouvrir("eleves.dat", f, "wb")
Ecrire(f, e)               // une fiche
Fermer(f)

Ouvrir("eleves.dat", f, "rb")
Tant que (non Fin_Fichier(f)) faire
   Lire(f, e)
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
   Ouvrir(nom_fichier, f, "w")
   Pour i de 0 à n - 1 faire
      Ecrire_nl(f, L[i])
   Fin Pour
   Fermer(f)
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
   Ouvrir(nom, f, "r")
   c ← 0
   Tant que (non Fin_Fichier(f)) faire
      Lire_Ligne(f, ligne)
      c ← c + 1
   Fin Tant que
   Fermer(f)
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
   Ouvrir(nom, f, "r")
   s ← 0
   nb ← 0
   Tant que (non Fin_Fichier(f)) faire
      Lire_Ligne(f, ligne)
      s ← s + valeur(partie après ";" de ligne)
      nb ← nb + 1
   Fin Tant que
   Fermer(f)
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
   Ouvrir(nom, f, "ab")
   Ecrire(f, e)
   Fermer(f)
Fin

Fonction charger (nom : Chaîne) : Tab
TDO : f : Fichier ; T : Tab ; e : Eleve ; k : Entier
Début
   Ouvrir(nom, f, "rb")
   k ← 0
   Tant que (non Fin_Fichier(f)) faire
      Lire(f, e)
      T[k] ← e
      k ← k + 1
   Fin Tant que
   Fermer(f)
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
      hOL(`<b>Dessiner</b> la fenêtre dans Qt Designer : glisser des widgets (étiquettes, champs, boutons).`, `<b>Nommer</b> chaque widget utile (propriété <code>objectName</code>) : par exemple <code>leNombre</code>, <code>btCalculer</code>, <code>lbResultat</code>.`, `<b>Enregistrer</b> le fichier, par exemple <code>fenetre.ui</code>, dans le dossier du programme.`, `<b>Charger</b> le fichier en Python avec <code>loadUi</code> (module <code>PyQt5.uic</code>).`, `<b>Relier</b> chaque événement (clic d'un bouton) à une fonction avec <code>connect</code>.`),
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
    B(`Les parties de Qt Designer`,
      hT(['Partie', 'Rôle'], [
        ['<b>Boîte de widgets</b> (Widget Box)', 'tous les éléments disponibles : Label, Line Edit, Push Button…'],
        ['<b>Zone de la fenêtre</b> (Form)', 'la surface de travail où l\'on dépose les widgets par glisser-déposer'],
        ['<b>Inspecteur d\'objets</b> (Object Inspector)', 'la liste des objets déjà déposés sur la fenêtre'],
        ['<b>Éditeur de propriétés</b> (Property Editor)', 'modifie l\'objet sélectionné : <b>Object Name</b>, texte, taille, police, couleur…'],
        ['<b>Éditeur de signaux et slots</b>', 'associe un signal (un clic) à un slot prédéfini (<code>clear()</code>, <code>close()</code>)'],
      ]) +
      hT(['Action', 'Comment faire'], [
        ['Nouvelle fenêtre', 'Fichier → Nouveau → <b>Main Window</b>'],
        ['Ajouter un widget', 'le glisser-déposer depuis la boîte de widgets'],
        ['Régler une propriété', 'sélectionner l\'objet, puis l\'éditeur de propriétés'],
        ['Changer couleur ou style', 'clic droit → « Modifier la feuille de style »'],
        ['Prévisualiser la fenêtre', '<b>Ctrl + R</b> (sans exécuter le programme Python)'],
      ]) +
      hP(`Le <b>Object Name</b> est un nom libre choisi par le programmeur (<code>c1</code>, <code>b1</code>, <code>res</code>, ou <code>leNom</code>, <code>btCalculer</code>…). C'est ce nom qui désigne le widget dans le programme Python : <code>f.c1</code> se lit « le widget c1 de la fenêtre f ». On le règle <b>avant</b> d'écrire le code.`),
      'trick', 'Label = عرض، Line Edit = إدخال، Push Button = فعل. والObject Name لازم يكون نفسو بالضبط في Qt Designer وفي الكود.'),
    B(`Programmation événementielle : événement, signal, slot`,
      hT(['Notion', 'Définition', 'Exemple'], [
        ['<b>Événement</b>', 'une action de l\'utilisateur sur l\'interface', 'un clic sur un bouton'],
        ['<b>Signal</b>', 'l\'événement produit par un widget', '<code>clicked()</code> d\'un Push Button'],
        ['<b>Slot</b>', 'la fonction (le module) appelée en réponse à un signal', '<code>def calculer(): …</code>'],
        ['<b>Connexion</b>', 'l\'association d\'un signal à un slot', '<code>f.btCalculer.clicked.connect(calculer)</code>'],
      ]) +
      hP(`Les modules ne sont pas appelés dans un ordre fixé à l'avance : ils s'exécutent à la suite d'un événement. Un signal <b>sans connexion</b> ne déclenche rien : il faut toujours écrire la ligne <code>connect</code>. Dans Qt Designer, le mode <b>Édition des signaux et slots</b> (touche <b>F4</b>) connecte un signal à un slot prédéfini sans passer par Python : <code>clear()</code> vide une zone, <code>close()</code> ferme la fenêtre.`),
      'idea', 'الclic هو الحدث (événement)، وclicked هو الsignal، والfonction اللي تتنفّذ هي الslot. والconnect هو الخيط اللي يربطهم.'),
    B(`Le squelette d'un programme Python`,
      hP(`Le programme Python <b>ne dessine pas</b> la fenêtre : il la <b>charge</b> depuis le fichier <code>.ui</code>, l'affiche, puis connecte chaque bouton au module à exécuter.`) +
      hT(['Instruction Python', 'Rôle'], [
        [hCode('from PyQt5.QtWidgets import QApplication'), 'importer la classe QApplication'],
        [hCode('from PyQt5.uic import loadUi'), 'importer la fonction qui charge un fichier .ui'],
        [hCode('app = QApplication([])'), 'créer l\'application Qt'],
        [hCode('f = loadUi("fenetre.ui")'), 'charger la fenêtre dessinée avec Qt Designer'],
        [hCode('f.show()'), 'rendre la fenêtre visible'],
        [hCode('f.btCalculer.clicked.connect(calculer)'), 'connecter le clic du bouton au module <code>calculer</code>'],
        [hCode('app.exec()'), 'lancer l\'application (toujours en dernier)'],
      ]) +
      hC(`from PyQt5.QtWidgets import QApplication
from PyQt5.uic import loadUi

def calculer():
    n = int(f.leNombre.text())           # lit le champ (une chaîne)
    f.lbResultat.setText(str(n * 2))     # affiche le résultat (une chaîne)

app = QApplication([])
f = loadUi("fenetre.ui")
f.show()
f.btCalculer.clicked.connect(calculer)
app.exec()`) +
      hP(`Les importations et la création de l'application viennent <b>en premier</b> ; <code>app.exec()</code> vient <b>toujours en dernier</b>. Le nom du fichier <code>.ui</code> s'écrit exactement comme il a été enregistré, extension comprise. Les modules (slots) sont définis <b>avant</b> la ligne <code>connect</code> qui les utilise.`),
      'idea', 'f.leNombre هو الحقل اللي سمّيتو leNombre في Qt Designer. f هي الشاشة اللي حمّلناها بـ loadUi.'),
    B(`Lire, afficher, vider`,
      hT(['Opération', 'Widget', 'Syntaxe Python', 'Exemple'], [
        ['Lire une saisie', 'Line Edit', hCode('f.leNom.text()'), hCode('ch = f.leNom.text()')],
        ['Afficher un résultat', 'Label', hCode('f.lbRes.setText(chaîne)'), hCode('f.lbRes.setText("Bonjour " + ch)')],
        ['Vider une zone', 'Line Edit / Label', hCode('f.leNom.clear()'), hCode('f.leNom.clear()')],
      ]) +
      hUL('<code>text()</code> renvoie <b>toujours une chaîne</b> : la convertir avec <code>int()</code> ou <code>float()</code> avant tout calcul.', '<b>Avant de convertir</b>, vérifier la validité de la saisie (<code>isdecimal()</code>, longueur, intervalle…).', '<code>setText()</code> n\'accepte qu\'une chaîne : convertir un nombre avec <code>str()</code>.') +
      hP(`<b>Vider des zones au clic d'un bouton « Effacer »</b> : par Qt Designer (slot prédéfini <code>clear()</code>) quand il n'y a qu'une zone ; par Python (un module <code>effacer</code>) quand il y en a plusieurs :`) +
      hC(`def effacer():
    f.c1.clear()
    f.res.setText("")
    f.c1.setFocus()          # remet le curseur dans la zone de saisie

f.b2.clicked.connect(effacer)   # sans parenthèses`),
      'warn', 'text() يرجّع نص دايما. باش تحسب لازم int() ولا float(). وللعرض: setText(str(نتيجة)). وconnect(effacer) بلا أقواس.'),
    B(`Gérer les erreurs de saisie`,
      hP(`Si l'utilisateur laisse le champ vide ou écrit « abc », <code>int(...)</code> déclenche une erreur. On <b>vérifie d'abord</b> la saisie : <code>isdecimal()</code> est vrai si la chaîne ne contient que des chiffres. Pour un réel, ou en dernier recours, on protège la conversion avec <code>try / except ValueError</code>. On affiche le message dans un label ou dans une boîte <code>QMessageBox</code>.`) +
      hC(`def calculer():
    ch = f.leNombre.text()
    if ch.isdecimal():
        f.lbResultat.setText(str(int(ch) * 2))
    else:
        f.lbResultat.setText("Entre un entier")`) +
      hP(`Exemple complet du programme : une application « Bonjour » qui vérifie que le nom ne contient que des lettres.`) +
      hC(`from PyQt5.QtWidgets import QApplication
from PyQt5.uic import loadUi

def verif(ch):
    i = 0
    test = True
    while (test == True) and (i < len(ch)):
        if "A" <= ch[i].upper() <= "Z":
            i = i + 1
        else:
            test = False
    return test

def bonjour():
    prenom = f.c1.text()
    if verif(prenom):
        resultat = "Bonjour " + prenom
    else:
        resultat = "Le nom est invalide"
    f.res.setText(resultat)

app = QApplication([])
f = loadUi("ApplicationDirecte.ui")
f.show()
f.b.clicked.connect(bonjour)
app.exec()`),
      'trick', 'قبل ما تحوّل بـ int()، افحص بـ isdecimal(). وكان المستعمل كتب حروف، اعطيه رسالة واضحة.'),
    B(`Exemple : nombre premier avec une interface`,
      hP(`On réutilise la fonction <code>premier</code> du chapitre sur l'arithmétique : l'interface sert seulement de <b>façade</b>. C'est une bonne pratique de garder le calcul dans une fonction indépendante, que l'on peut tester sans ouvrir la fenêtre.`) +
      hC(`def premier(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i = i + 1
    return True

def tester():
    ch = f.leN.text()
    if not ch.isdecimal():
        f.lbRes.setText("Entre un entier")
    elif premier(int(ch)):
        f.lbRes.setText(ch + " est premier")
    else:
        f.lbRes.setText(ch + " n'est pas premier")`),
      'idea', 'الحساب في fonction مستقلّة، والواجهة كان واجهة. هكا تنجم تختبر الfonction من غير ما تفتح الشاشة.'),
    B(`Erreurs fréquentes`,
      hUL(`<b>Nom différent</b> entre Qt Designer et le code : <code>AttributeError</code> (le widget n'existe pas).`, `Oublier de convertir le texte avec <code>int()</code> ou <code>float()</code>.`, `Écrire <code>connect(calculer())</code> avec parenthèses : le module s'exécute tout de suite.`, `Appeler <code>app.exec()</code> avant d'avoir défini ou connecté les modules (il doit être <b>en dernier</b>).`, `Écrire <code>setText(5)</code> au lieu de <code>setText(str(5))</code>.`, `Mettre le fichier .ui dans un autre dossier que le programme (ou lancer le programme depuis un autre dossier).`, `Ne pas gérer le champ vide.`),
      'warn', 'أغلب الأغلاط في Qt: إسم الwidget مختلف، نسيان int()، أو fichier .ui في دوسي آخر. راجعهم بالترتيب.'),
  ],
  ex: [
    hX('Débutant', hP(`Crée une fenêtre pour <b>additionner deux nombres</b> : deux champs de saisie, un bouton « Additionner » et une étiquette de résultat.`),
`Conception dans Qt Designer
   QLineEdit   Object Name : leA          (premier nombre)
   QLineEdit   Object Name : leB          (deuxième nombre)
   QPushButton Object Name : btAdditionner  (texte : Additionner)
   QLabel      Object Name : lbResultat   (résultat)
Fichier : addition.ui

Événement
   clic sur btAdditionner  →  module additionner()

Module additionner()
   lire leA et leB
   si les deux sont des entiers : afficher leur somme dans lbResultat
   sinon : afficher un message`,
`from PyQt5.QtWidgets import QApplication
from PyQt5.uic import loadUi

def additionner():
    a = f.leA.text()
    b = f.leB.text()
    if a.isdecimal() and b.isdecimal():
        f.lbResultat.setText("Somme = " + str(int(a) + int(b)))
    else:
        f.lbResultat.setText("Entre deux entiers")

app = QApplication([])
f = loadUi("addition.ui")
f.show()
f.btAdditionner.clicked.connect(additionner)
app.exec()`,
      { t1: 'Conception', t2: 'Python (PyQt5)', check: 'compile' }),
    hX('Débutant', hP(`Crée un <b>convertisseur de températures</b> : l'utilisateur saisit des degrés Celsius, le bouton affiche l'équivalent en Fahrenheit (F = C × 9 / 5 + 32).`),
`Conception dans Qt Designer
   QLineEdit   Object Name : leCelsius
   QPushButton Object Name : btConvertir
   QLabel      Object Name : lbFahrenheit
Fichier : temperature.ui

Événement
   clic sur btConvertir  →  module convertir()

Module convertir()
   c ← valeur réelle de leCelsius (avec protection)
   F ← c * 9 / 5 + 32
   afficher F dans lbFahrenheit`,
`from PyQt5.QtWidgets import QApplication
from PyQt5.uic import loadUi

def convertir():
    try:
        c = float(f.leCelsius.text())
    except ValueError:
        f.lbFahrenheit.setText("Entre un nombre")
        return
    fahr = c * 9 / 5 + 32
    f.lbFahrenheit.setText(str(fahr) + " °F")

app = QApplication([])
f = loadUi("temperature.ui")
f.show()
f.btConvertir.clicked.connect(convertir)
app.exec()`,
      { t1: 'Conception', t2: 'Python (PyQt5)', check: 'compile' }),
    hX('Maîtrise', hP(`Crée une fenêtre qui teste si un nombre est <b>premier</b> : un champ de saisie, un bouton « Tester » et une étiquette qui affiche « n est premier » ou « n n'est pas premier ». Gère le cas d'une saisie invalide.`),
`Conception dans Qt Designer
   QLineEdit   Object Name : leN
   QPushButton Object Name : btTester
   QLabel      Object Name : lbRes
Fichier : premier.ui

Fonction premier (n : Entier) : Booléen   (voir le chapitre arithmétique)

Module tester()
   Si la saisie n'est pas formée de chiffres
      afficher "Entre un entier"
   Sinon si premier(n) alors afficher "n est premier"
   Sinon afficher "n n'est pas premier"`,
`from PyQt5.QtWidgets import QApplication
from PyQt5.uic import loadUi

def premier(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i = i + 1
    return True

def tester():
    ch = f.leN.text()
    if not ch.isdecimal():
        f.lbRes.setText("Entre un entier")
    elif premier(int(ch)):
        f.lbRes.setText(ch + " est premier")
    else:
        f.lbRes.setText(ch + " n'est pas premier")

app = QApplication([])
f = loadUi("premier.ui")
f.show()
f.btTester.clicked.connect(tester)
app.exec()`,
      { t1: 'Conception', t2: 'Python (PyQt5)', check: 'compile' }),
    hX('Maîtrise', hP(`Crée une fenêtre de <b>gestion d'une liste de noms</b> : un champ de saisie, un bouton « Ajouter » qui ajoute le nom à une liste affichée (sans ajouter un nom vide), un bouton « Vider » qui efface la liste, et une étiquette qui affiche le nombre de noms.`),
`Conception dans Qt Designer
   QLineEdit   Object Name : leNom
   QPushButton Object Name : btAjouter
   QPushButton Object Name : btVider
   QListWidget Object Name : liste
   QLabel      Object Name : lbNombre
Fichier : noms.ui

Événements
   btAjouter → ajouter()    btVider → vider()

ajouter() : si le champ n'est pas vide
               ajouter le nom à la liste, vider le champ, mettre à jour le compteur
vider()   : effacer la liste, mettre le compteur à 0`,
`from PyQt5.QtWidgets import QApplication
from PyQt5.uic import loadUi

def maj_compteur():
    f.lbNombre.setText("Nombre de noms : " + str(f.liste.count()))

def ajouter():
    nom = f.leNom.text().strip()
    if nom == "":
        return                          # on n'ajoute pas un nom vide
    f.liste.addItem(nom)
    f.leNom.clear()
    maj_compteur()

def vider():
    f.liste.clear()
    maj_compteur()

app = QApplication([])
f = loadUi("noms.ui")
f.show()
f.btAjouter.clicked.connect(ajouter)
f.btVider.clicked.connect(vider)
app.exec()`,
      { t1: 'Conception', t2: 'Python (PyQt5)', check: 'compile' }),
  ],
  fiche: F([`Qt Designer dessine la fenêtre et crée un fichier .ui`, `Chaque widget utile reçoit un objectName (leX, btX, lbX)`, `uic.loadUi("fichier.ui", self) charge la fenêtre`, `Relier : widget.clicked.connect(self.methode) (sans parenthèses)`, `Lire un champ : text() (toujours une chaîne) ; écrire : setText(str(valeur))`, `Protéger les conversions : try / except ValueError + QMessageBox`, `Garder les calculs dans des fonctions séparées`], `self.bouton.clicked.connect(self.methode)`, [`Nom du widget différent du code`, `Oublier int() ou float()`, `connect(self.methode()) avec parenthèses`, `Fichier .ui dans un autre dossier`]),
});

// Fiches de révision détaillées (1/4) : bases de l'algorithmique.

Y('info-operations', {
  sections: [
    Fsec('Structure d\'un algorithme et correspondance avec Python',
      hDF(`Algorithme Surface
TDO : r, s : Réel
Début
   Écrire("Rayon : ")
   Lire(r)
   s ← 3.14 * r * r
   Écrire("Surface = ", s)
Fin`, `r = float(input("Rayon : "))
s = 3.14 * r * r
print("Surface =", s)`) +
      hT(['Algorithme', 'Python', 'Rôle'], [
        [hCode('x ← 5'), hCode('x = 5'), 'affectation (jamais = en algorithme)'],
        [hCode('Lire(x)'), hCode('x = int(input())'), 'saisie (input renvoie une chaîne)'],
        [hCode('Écrire(x)'), hCode('print(x)'), 'affichage'],
        [hCode('a div b'), hCode('a // b'), 'quotient entier'],
        [hCode('a mod b'), hCode('a % b'), 'reste de la division'],
        [hCode('a = b / a ≠ b'), hCode('a == b / a != b'), 'comparaisons'],
        [hCode('et / ou / non'), hCode('and / or / not'), 'opérateurs logiques'],
      ])),
    Fsec('Types et opérations',
      hT(['Type (algorithme)', 'Python', 'Exemples de valeurs'], [['Entier', hCode('int'), '12, -3, 0'], ['Réel', hCode('float'), '3.14, -0.5'], ['Booléen', hCode('bool'), 'Vrai / Faux (True / False)'], ['Caractère, Chaîne', hCode('str'), '"a", "bonjour"']]) +
      hT(['Opération', 'Exemple', 'Résultat'], [
        ['Quotient entier', hEx('17 // 5', '3'), 'div'],
        ['Reste', hEx('17 % 5', '2'), 'mod : n % 2 == 0 teste la parité'],
        ['Division réelle', hEx('7 / 2', '3.5'), 'toujours un réel en Python'],
        ['Puissance', hEx('2 ** 3', '8'), 'Python : **'],
        ['Décomposition', hEx('(17 // 5) * 5 + 17 % 5', '17'), 'n = (n div d) × d + (n mod d)'],
      ])),
    Fsec('Les fonctions prédéfinies sur les chaînes',
      hP('Les indices commencent à <b>0</b> : le dernier caractère est à l\'indice <code>long(ch) - 1</code>. Exemples avec <code>ch = "tester"</code>.') +
      hT(['Algorithme', 'Python', 'Rôle', 'Exemple'], [
        [hCode('ch[i]'), hCode('ch[i]'), 'caractère d\'indice i', hEx('ch[1]', '"e"', 'ch = "tester"')],
        [hCode('sous_chaine(ch, d, f)'), hCode('ch[d:f]'), 'de l\'indice d à f - 1 (<b>f exclu</b>)', hEx('ch[1:3]', '"es"', 'ch = "tester"')],
        [hCode('long(ch)'), hCode('len(ch)'), 'longueur', hEx('len(ch)', '6', 'ch = "tester"')],
        [hCode('pos(ch2, ch1)'), hCode('ch1.find(ch2)'), 'position de ch2 dans ch1 (sinon -1)', hEx('ch.find("st")', '2', 'ch = "tester"')],
        [hCode('efface(ch, d, f)'), hCode('ch[:d] + ch[f:]'), 'efface de l\'indice d à f - 1', hEx('ch[:1] + ch[3:]', '"tter"', 'ch = "tester"')],
        [hCode('majus(ch)'), hCode('ch.upper()'), 'majuscules', hEx('ch.upper()', '"TESTER"', 'ch = "tester"')],
        [hCode('estnum(ch)'), hCode('ch.isdecimal()'), 'vrai si que des chiffres', hEx('"489".isdecimal()', 'True') + '<br>' + hEx('"48.5".isdecimal()', 'False')],
      ])),
    Fsec('Fonctions prédéfinies sur les nombres',
      hT(['Algorithme', 'Python', 'Rôle', 'Exemple'], [
        [hCode('Arrondi(x)'), hCode('round(x)'), 'entier le plus proche', hEx('round(3.7)', '4')],
        [hCode('Arrondi(x, n)'), hCode('round(x, n)'), 'n décimales', hEx('round(1.512, 2)', '1.51')],
        [hCode('RacineCarré(x)'), hCode('sqrt(x)'), 'racine carrée (<code>from math import sqrt</code>)', hEx('sqrt(9)', '3.0', 'from math import sqrt')],
        [hCode('Aléa(vi, vf)'), hCode('randint(vi, vf)'), 'entier au hasard dans [vi, vf]', '<code>randint(1, 6)</code> → 1 à 6'],
        [hCode('Ent(x)'), hCode('int(x)'), 'partie entière', hEx('int(3.9)', '3')],
        [hCode('Abs(x)'), hCode('abs(x)'), 'valeur absolue', hEx('abs(-5)', '5')],
      ]) + hP('Cas du <b>.5</b> : Python arrondit au pair le plus proche (' + hEx('round(2.5)', '2') + ', ' + hEx('round(3.5)', '4') + ').')),
    Fsec('Caractères et conversions entre types',
      hT(['Algorithme', 'Python', 'Exemple'], [
        [hCode('Ord(c)'), hCode('ord(c)'), hEx('ord("A")', '65')],
        [hCode('Chr(d)'), hCode('chr(d)'), hEx('chr(65)', '"A"')],
        [hCode('valeur(ch)'), hCode('int(ch)'), hEx('int("3")', '3')],
        [hCode('valeur(ch)'), hCode('float(ch)'), hEx('float("3.2")', '3.2')],
        [hCode('convch(n)'), hCode('str(n)'), hEx('str(123)', '"123"')],
        [hCode('bool(ch)'), hCode('bool(ch)'), hEx('bool("")', 'False') + ' ; ' + hEx('bool(0)', 'False')],
      ]) + hP('<code>Ord</code> donne le code ASCII : une minuscule = sa majuscule + 32 (' + hEx('ord("a")', '97') + ').')),
  ],
  pieges: [
    '<code>input()</code> renvoie une <b>chaîne</b> : écrire <code>int(input())</code>.',
    'En Python, on compare avec <code>==</code> ; <code>=</code> est l\'affectation (et <code>←</code> en algorithme).',
    '<code>div</code> → <code>//</code> et <code>mod</code> → <code>%</code> : ' + hEx('5 // 2', '2') + ', ' + hEx('5 % 2', '1') + '.',
    '<code>ch[d:f]</code> s\'arrête à <b>f - 1</b>, et les indices partent de 0.',
    '<code>int(3.9)</code> coupe (3), <code>round(3.9)</code> arrondit (4).',
    '<code>int("3.5")</code> → <b>erreur</b> : utilise <code>float("3.5")</code>.',
  ],
});

Y('info-controle', {
  sections: [
    Fsec('Les structures conditionnelles',
      hDF(`Si (note >= 10) alors
   Écrire("Admis")
Sinon
   Écrire("Refusé")
Fin Si`, `if note >= 10:
    print("Admis")
else:
    print("Refusé")`) +
      hT(['Forme', 'Algorithme', 'Python'], [
        ['Condition simple', hCode('Si (c) alors … Fin Si'), hCode('if c:')],
        ['Deux cas exclusifs', hCode('Si (c) alors … Sinon … Fin Si'), hCode('if c: … else: …')],
        ['Plusieurs cas', hCode('Si … Sinon Si … Sinon … Fin Si'), hCode('if … elif … else:')],
        ['Choix sur une valeur', hCode('Selon x  v1 : …  v2 ou v3 : …  Sinon …  Fin Selon'), hCode('match x: case v1: … case _: …  (ou if / elif)')],
      ]) + hP('En Python, les deux-points <code>:</code> et l\'<b>indentation</b> (4 espaces) remplacent « alors » et « Fin Si ».')),
    Fsec('Conditions et opérateurs logiques',
      hT(['Opérateur', 'Python', 'Vrai quand…', 'Exemple'], [
        ['et', hCode('and'), 'les deux conditions sont vraies', hEx('5 > 2 and 5 < 10', 'True')],
        ['ou', hCode('or'), 'au moins une condition est vraie', hEx('5 < 2 or 5 < 10', 'True')],
        ['non', hCode('not'), 'la condition est fausse', hEx('not (5 > 2)', 'False')],
      ]) + hP('Une condition est un <b>Booléen</b> : ' + hEx('7 % 2 == 0', 'False') + ' (7 est impair). Intervalle : <code>0 <= n and n <= 20</code>, ou en Python <code>0 <= n <= 20</code>.')),
    Fsec('Modèles à retenir',
      hDF(`// Maximum de deux nombres
Si (a > b) alors
   m ← a
Sinon
   m ← b
Fin Si

// Mention
Si (moy >= 16) alors m ← "TB"
Sinon Si (moy >= 14) alors m ← "B"
Sinon Si (moy >= 10) alors m ← "P"
Sinon m ← "Ajourné"
Fin Si`, `# Maximum de deux nombres
if a > b:
    m = a
else:
    m = b

# Mention
if moy >= 16:
    m = "TB"
elif moy >= 14:
    m = "B"
elif moy >= 10:
    m = "P"
else:
    m = "Ajourné"`) +
      hP('Dans un enchaînement <code>Sinon Si</code>, le <b>premier test vrai</b> gagne : on commence par le cas le plus exigeant. <b>Testez toujours les valeurs limites</b> (0, 10, 20…).')),
  ],
  pieges: [
    '<code>=</code> au lieu de <code>==</code> dans une condition Python.',
    'Oublier <code>Fin Si</code> (algorithme) ou les deux-points (Python).',
    'Deux <code>Si</code> successifs au lieu d\'un <code>Sinon</code> : les deux peuvent s\'exécuter.',
    'Mal ordonner les <code>Sinon Si</code> : le cas général masque les cas particuliers.',
    'Écrire <code>0 &lt; n &lt; 20</code> en algorithme : il faut <code>(0 &lt; n) et (n &lt; 20)</code>.',
    'Comparer une chaîne et un nombre sans conversion.',
  ],
});

Y('info-pour', {
  sections: [
    Fsec('La boucle Pour : nombre de tours connu',
      hDF(`Pour i de 1 à 5 faire
   Écrire(i * i)
Fin Pour`, `for i in range(1, 6):
    print(i * i)`) +
      hT(['Algorithme', 'Python', 'Valeurs prises par i'], [
        [hCode('Pour i de 1 à n'), hCode('range(1, n + 1)'), '1, 2, …, n'],
        [hCode('Pour i de 0 à n - 1'), hCode('range(n)'), '0, 1, …, n - 1'],
        [hCode('Pour i de d à f'), hCode('range(d, f + 1)'), 'd, d+1, …, f'],
        [hCode('Pour i de d à f Pas = p'), hCode('range(d, f + 1, p)'), 'd, d+p, d+2p, … (≤ f)'],
        [hCode('Pour i de f à d Pas = -1'), hCode('range(f, d - 1, -1)'), 'f, f-1, …, d (décroissant)'],
      ]) + hP('Nombre de tours = <b>f − d + 1</b>. Le compteur <code>i</code> est géré par la boucle : on ne le modifie jamais dedans.') +
      hP('Python : ' + hEx('list(range(1, 6))', '[1, 2, 3, 4, 5]') + ' ; ' + hEx('list(range(5, 0, -1))', '[5, 4, 3, 2, 1]') + '.')),
    Fsec('Accumulateurs : somme, produit, compteur',
      hT(['But', 'Initialisation', 'Dans la boucle'], [
        ['Somme', hCode('s ← 0'), hCode('s ← s + i')],
        ['Produit (factorielle)', hCode('p ← 1'), hCode('p ← p * i')],
        ['Compteur', hCode('c ← 0'), hCode('Si (condition) alors c ← c + 1')],
        ['Maximum', hCode('m ← premier'), hCode('Si (x > m) alors m ← x')],
      ]) +
      hDF(`s ← 0
Pour i de 1 à n faire
   s ← s + i
Fin Pour
Écrire(s)`, `s = 0
for i in range(1, n + 1):
    s = s + i
print(s)`) +
      hP('Exemples : ' + hEx('sum(range(1, 6))', '15') + ' (1+2+3+4+5) ; ' + hEx('1 * 2 * 3 * 4 * 5', '120') + ' (5!).')),
    Fsec('Boucles imbriquées',
      hDF(`Pour i de 1 à 3 faire
   Pour j de 1 à 3 faire
      Écrire(i * j)
   Fin Pour
Fin Pour`, `for i in range(1, 4):
    for j in range(1, 4):
        print(i * j)`) +
      hP('Pour chaque tour de la boucle extérieure, la boucle intérieure fait tous ses tours : ici 3 × 3 = <b>9</b> exécutions du corps.')),
  ],
  pieges: [
    'Initialiser la somme à 1 ou le produit à 0.',
    '<code>range(1, n)</code> s\'arrête à n − 1 : il faut <code>range(1, n + 1)</code>.',
    'Mettre l\'initialisation (<code>s ← 0</code>) <b>dans</b> la boucle.',
    'Modifier le compteur <code>i</code> à l\'intérieur de la boucle.',
    'Utiliser <code>Pour</code> quand le nombre de tours n\'est pas connu (il faut <code>Tant que</code>).',
    'Oublier l\'indentation du corps de la boucle en Python.',
  ],
});

Y('info-tableaux', {
  sections: [
    Fsec('Déclarer et remplir un tableau',
      hP('Un tableau regroupe <b>n éléments du même type</b> sous un seul nom. Chaque case est repérée par son <b>indice</b>, de <b>0 à n - 1</b>.') +
      hDF(`T : Tableau de 5 Entier
Pour i de 0 à 4 faire
   Lire(T[i])
Fin Pour`, `T = [0] * 5
for i in range(5):
    T[i] = int(input())`) +
      hT(['Opération', 'Algorithme', 'Python'], [
        ['Case d\'indice i', hCode('T[i]'), hCode('T[i]')],
        ['Taille', hCode('n'), hCode('len(T)')],
        ['Dernier élément', hCode('T[n - 1]'), hCode('T[-1]  ou  T[len(T) - 1]')],
        ['Ajouter à la fin (liste)', '—', hCode('T.append(v)')],
      ]) + hP(hEx('T[2]', '30', 'T = [10, 20, 30, 40]') + ' ; ' + hEx('len(T)', '4', 'T = [10, 20, 30, 40]') + ' ; ' + hEx('T[-1]', '40', 'T = [10, 20, 30, 40]') + '.')),
    Fsec('Parcours et calculs classiques',
      hDF(`s ← 0
m ← T[0]
Pour i de 0 à n - 1 faire
   s ← s + T[i]
   Si (T[i] > m) alors
      m ← T[i]
   Fin Si
Fin Pour`, `s = 0
m = T[0]
for i in range(n):
    s = s + T[i]
    if T[i] > m:
        m = T[i]`) +
      hT(['Calcul', 'Méthode'], [
        ['Somme, moyenne', 's ← 0 puis s ← s + T[i] ; moyenne = s / n'],
        ['Maximum', 'partir de T[0], jamais de 0'],
        ['Position du maximum', 'mémoriser l\'indice p (la valeur est T[p])'],
        ['Compter', 'compteur c incrémenté quand la condition est vraie'],
      ]) + hP('Contrôle : ' + hEx('sum(T)', '100', 'T = [10, 20, 30, 40]') + ' ; ' + hEx('max(T)', '40', 'T = [10, 20, 30, 40]') + ' ; ' + hEx('T.index(40)', '3', 'T = [10, 20, 30, 40]') + '.')),
  ],
  pieges: [
    '<code>T[n]</code> n\'existe pas : le dernier indice est <b>n - 1</b>.',
    'Parcourir de 1 à n au lieu de 0 à n - 1.',
    'Initialiser le maximum à 0 (faux si toutes les valeurs sont négatives).',
    'Mélanger des types différents dans un même tableau.',
    'Écrire <code>T[0] = …</code> sur une liste vide (<code>IndexError</code>) : utiliser <code>append</code> ou <code>[0] * n</code>.',
    'Afficher avant d\'avoir rempli le tableau.',
  ],
});

Y('info-tant-que', {
  sections: [
    Fsec('Tant que et Répéter',
      hDF(`Tant que (n ≠ 0) faire
   s ← s + n mod 10
   n ← n div 10
Fin Tant que

Répéter
   Lire(x)
Jusqu'à (x > 0)`, `while n != 0:
    s = s + n % 10
    n = n // 10

x = int(input())
while not (x > 0):
    x = int(input())`) +
      hT(['', 'Tant que', 'Répéter … Jusqu\'à'], [
        ['Test', 'au <b>début</b>', 'à la <b>fin</b>'],
        ['Nombre de tours', 'de 0 à plusieurs', 'au moins 1'],
        ['La boucle continue tant que…', 'la condition est <b>vraie</b>', 'la condition est <b>fausse</b>'],
        ['Python', hCode('while cond:'), hCode('while not (cond_arrêt): …')],
      ])),
    Fsec('Chiffres d\'un nombre et contrôle de saisie',
      hT(['Opération', 'Algorithme', 'Python', 'Exemple'], [
        ['Dernier chiffre', hCode('n mod 10'), hCode('n % 10'), hEx('4372 % 10', '2')],
        ['Supprimer le dernier chiffre', hCode('n div 10'), hCode('n // 10'), hEx('4372 // 10', '437')],
        ['Compter les chiffres', hCode('c ← c + 1'), hCode('len(str(n))'), hEx('len(str(4372))', '4')],
      ]) +
      hDF(`Répéter
   Lire(note)
Jusqu'à (note >= 0) et (note <= 20)`, `note = int(input())
while note < 0 or note > 20:
    note = int(input())`, ['Contrôle de saisie', 'Python (Tant que avec lecture avant)'])),
    Fsec('Règle d\'or : la condition doit pouvoir changer',
      hP('Dans le corps de la boucle, on modifie <b>toujours</b> ce qui est testé (<code>n ← n div 10</code>, une nouvelle lecture…). Sinon la boucle est <b>infinie</b>.') +
      hBox('Répéter s\'arrête quand la condition est VRAIE ; Tant que continue quand elle est VRAIE')),
  ],
  pieges: [
    'Boucle infinie : la variable testée n\'est jamais modifiée.',
    'Oublier la lecture (ou l\'initialisation) <b>avant</b> un <code>Tant que</code>.',
    'Mélanger la condition d\'arrêt (Répéter) et la condition de continuation (Tant que).',
    'Oublier <code>n ← n div 10</code> dans l\'extraction des chiffres.',
    'Utiliser <code>Tant que</code> avec <code>/</code> au lieu de <code>div</code> : n ne devient jamais 0.',
    'Python n\'a pas de Répéter : <code>while not (condition_d_arrêt)</code>, avec la première lecture <b>avant</b> la boucle (pas de <code>break</code>).',
  ],
});

Y('info-sous-programmes', {
  sections: [
    Fsec('Fonction ou procédure ?',
      hT(['', 'Fonction', 'Procédure'], [
        ['Rôle', 'calcule et <b>renvoie</b> une valeur', 'réalise une <b>action</b> (affichage, modification)'],
        ['Mot-clé', hCode('Retourner'), 'pas de Retourner'],
        ['Appel', 'dans une expression : ' + hCode('y ← f(x)'), 'comme une instruction : ' + hCode('afficher(x)')],
        ['Python', hCode('def f(x): … return …'), hCode('def p(x): …')],
      ]) +
      hDF(`Fonction carre (x : Entier) : Entier
Début
   Retourner x * x
Fin

Procédure bonjour (nom : Chaîne)
Début
   Écrire("Bonjour ", nom)
Fin`, `def carre(x):
    return x * x

def bonjour(nom):
    print("Bonjour", nom)`)),
    Fsec('Paramètres et variables',
      hUL('<b>Paramètres formels</b> : ceux de l\'en-tête (<code>x</code>). <b>Paramètres effectifs</b> : ceux de l\'appel (<code>carre(5)</code>) : même nombre, même ordre, même type.', '<b>Variables locales</b> : déclarées dans le sous-programme, invisibles à l\'extérieur.', '<b>Passage par référence</b> : <code>@T</code> dans l\'en-tête signifie que le sous-programme peut <b>modifier</b> l\'argument.') +
      hDF(`Procédure echanger (@a, @b : Entier)
Début
   aux ← a
   a ← b
   b ← aux
Fin`, `def echanger(t, i, j):
    aux = t[i]
    t[i] = t[j]
    t[j] = aux`, ['Algorithme (par référence)', 'Python (on modifie la liste)']) +
      hP('Exemple : ' + hEx('carre(5)', '25', 'def carre(x):\n    return x * x') + '.')),
    Fsec('Passage par adresse d\'un paramètre simple',
      hP('Python passe les <b>listes</b> par référence, mais pas un entier, un réel ou une chaîne : la procédure avec <code>@n</code> devient une <b>fonction qui retourne</b> n.') +
      hDF(`Procédure saisie (@n : Entier)
Début
   Lire(n)
Fin`, `def saisie():
    n = int(input())
    return n

n = saisie()`)),
    Fsec('Programme principal',
      hDF(`Début
   Lire(n)
   Écrire(carre(n))
Fin`, `n = int(input())
print(carre(n))`) + hP('Le programme principal <b>appelle</b> les sous-programmes. Un sous-programme est écrit une fois, utilisé autant de fois que nécessaire.')),
  ],
  pieges: [
    'Oublier <code>Retourner</code> dans une fonction (elle ne renvoie rien).',
    'Écrire (<code>Écrire</code>) au lieu de <code>Retourner</code> quand on veut une valeur réutilisable.',
    'Mauvais nombre ou mauvais ordre de paramètres à l\'appel.',
    'Utiliser une variable locale à l\'extérieur du sous-programme.',
    'Oublier <code>@</code> sur un paramètre qui doit être modifié.',
    'Appeler une procédure dans une expression (<code>x ← afficher(3)</code>).',
  ],
});

Y('info-sp-tableau', {
  sections: [
    Fsec('Passer un tableau à un sous-programme',
      hP('On passe toujours le tableau <b>et</b> son nombre d\'éléments <code>n</code>. Si le sous-programme doit modifier le tableau, on met <code>@T</code>.') +
      hDF(`Procédure remplir (@T : Tab ; n : Entier)
Début
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
Fin

Fonction somme (T : Tab ; n : Entier) : Entier
Début
   s ← 0
   Pour i de 0 à n - 1 faire
      s ← s + T[i]
   Fin Pour
   Retourner s
Fin`, `def remplir(T, n):
    for i in range(n):
        T[i] = int(input())

def somme(T, n):
    s = 0
    for i in range(n):
        s = s + T[i]
    return s`)),
    Fsec('Fonctions classiques sur les tableaux',
      hT(['Sous-programme', 'Type', 'Idée'], [
        ['Somme, moyenne', 'fonction', 'accumuler dans s'],
        ['Maximum / minimum', 'fonction', 'partir de T[0]'],
        ['Position du maximum', 'fonction', 'mémoriser l\'indice p ; résultat T[p]'],
        ['Recherche d\'une valeur', 'fonction booléenne ou position', '<code>Retourner Vrai</code> dans la boucle, <code>Retourner Faux</code> <b>après</b>'],
        ['Remplir, afficher, inverser', 'procédure', 'modifie ou affiche, ne renvoie rien'],
      ]) +
      hDF(`Fonction cherche (T : Tab ; n, x : Entier) : Booleen
Début
   Pour i de 0 à n - 1 faire
      Si (T[i] = x) alors
         Retourner Vrai
      Fin Si
   Fin Pour
   Retourner Faux
Fin`, `def cherche(T, n, x):
    for i in range(n):
        if T[i] == x:
            return True
    return False`) +
      hP('Test : ' + hEx('cherche([3, 8, 5], 3, 8)', 'True', 'def cherche(T, n, x):\n    for i in range(n):\n        if T[i] == x:\n            return True\n    return False') + ' ; ' + hEx('cherche([3, 8, 5], 3, 4)', 'False', 'def cherche(T, n, x):\n    for i in range(n):\n        if T[i] == x:\n            return True\n    return False') + '.')),
  ],
  pieges: [
    'Oublier de passer <code>n</code> avec le tableau.',
    '<code>Retourner Faux</code> <b>dans</b> la boucle : on abandonne dès le premier élément différent.',
    'Oublier <code>@</code> sur un tableau que la procédure modifie.',
    'Maximum initialisé à 0 au lieu de <code>T[0]</code>.',
    'Confondre la position (indice) et la valeur : <code>T[p]</code>.',
    'Une fonction qui affiche au lieu de retourner : on ne peut pas réutiliser son résultat.',
  ],
});

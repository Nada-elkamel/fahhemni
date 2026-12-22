// Fiches de révision détaillées (2/4) : arithmétique, recherche, tris, matrices, bases.

Y('info-arith', {
  sections: [
    Fsec('Diviseurs et divisibilité',
      hT(['Notion', 'Test', 'Exemple'], [
        ['<b>a</b> divise <b>n</b>', hCode('n mod a = 0'), hEx('12 % 4 == 0', 'True')],
        ['Pair / impair', hCode('n mod 2 = 0'), hEx('7 % 2 == 0', 'False')],
        ['Diviseurs de n', 'tester i de 1 à n', hEx('[i for i in range(1, 13) if 12 % i == 0]', '[1, 2, 3, 4, 6, 12]')],
        ['Nombre parfait', 'somme des diviseurs propres = n', hEx('sum(i for i in range(1, 6) if 6 % i == 0)', '6')],
      ]) +
      hDF(`s ← 0
Pour i de 1 à n - 1 faire
   Si (n mod i = 0) alors
      s ← s + i
   Fin Si
Fin Pour
Si (s = n) alors Écrire("parfait")`, `s = 0
for i in range(1, n):
    if n % i == 0:
        s = s + i
if s == n:
    print("parfait")`)),
    Fsec('Nombres premiers',
      hP('Un entier <b>n ≥ 2</b> est premier s\'il n\'a <b>aucun diviseur</b> entre 2 et √n (on teste <code>i * i ≤ n</code>).') +
      hDF(`Fonction premier (n : Entier) : Booleen
Début
   Si (n < 2) alors Retourner Faux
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
      hP('Test : ' + hEx('[n for n in range(2, 20) if premier(n)]', '[2, 3, 5, 7, 11, 13, 17, 19]', 'def premier(n):\n    if n < 2:\n        return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return False\n        i = i + 1\n    return True') + '.')),
    Fsec('PGCD et PPCM (algorithme d\'Euclide)',
      hDF(`Fonction pgcd (a, b : Entier) : Entier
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
      hT(['Notion', 'Formule', 'Exemple (48 et 18)'], [
        ['PGCD', 'Euclide : PGCD(a, b) = PGCD(b, a mod b)', hEx('pgcd(48, 18)', '6', 'def pgcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a')],
        ['PPCM', hCode('(a × b) div PGCD(a, b)'), hEx('48 * 18 // 6', '144')],
        ['Fraction irréductible', 'diviser numérateur et dénominateur par le PGCD', hEx('(18 // 6, 48 // 6)', '(3, 8)')],
        ['Premiers entre eux', 'PGCD = 1', hEx('pgcd(9, 28) == 1', 'True', 'def pgcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a')],
      ])),
    Fsec('Décomposition en facteurs premiers',
      hDF(`i ← 2
Tant que (n > 1) faire
   Si (n mod i = 0) alors
      Écrire(i)
      n ← n div i
   Sinon
      i ← i + 1
   Fin Si
Fin Tant que`, `i = 2
while n > 1:
    if n % i == 0:
        print(i)
        n = n // i
    else:
        i = i + 1`) + hP('Exemple : 60 = 2 × 2 × 3 × 5.')),
  ],
  pieges: [
    'Considérer 1 comme premier.',
    'Mauvais ordre des affectations dans Euclide (<code>a ← b</code> avant d\'avoir calculé <code>r</code>).',
    '<code>Retourner Vrai</code> <b>dans</b> la boucle de test de primalité.',
    'Diviser avec <code>/</code> au lieu de <code>div</code> (<code>//</code>) : on obtient un réel.',
    'Tester jusqu\'à n au lieu de √n : correct mais très lent.',
    'Oublier de traiter n &lt; 2.',
  ],
});

Y('info-recherche', {
  sections: [
    Fsec('Recherche séquentielle',
      hP('On parcourt le tableau jusqu\'à trouver ou finir. <b>Marche sur tout tableau</b>, trié ou non.') +
      hDF(`i ← 0
Tant que (i < n) et (T[i] ≠ x) faire
   i ← i + 1
Fin Tant que
Si (i < n) alors Retourner i
Sinon Retourner -1`, `i = 0
while i < n and T[i] != x:
    i = i + 1
if i < n:
    print(i)
else:
    print(-1)`) + hBox('Condition : (i &lt; n) et (T[i] ≠ x), dans cet ordre')),
    Fsec('Recherche dichotomique',
      hP('Condition : le tableau est <b>trié</b>. On compare <code>x</code> au milieu <code>m = (d + f) div 2</code> et on garde la bonne moitié.') +
      hDF(`d ← 0 ; f ← n - 1 ; trouve ← Faux
Tant que (d <= f) et (trouve = Faux) faire
   m ← (d + f) div 2
   Si (T[m] = x) alors
      trouve ← Vrai
   Sinon
      Si (x < T[m]) alors f ← m - 1
      Sinon d ← m + 1
   Fin Si
Fin Tant que`, `d, f, trouve = 0, n - 1, False
while d <= f and not trouve:
    m = (d + f) // 2
    if T[m] == x:
        trouve = True
    elif x < T[m]:
        f = m - 1
    else:
        d = m + 1`) +
      hTR(['d', 'f', 'm', 'T[m]', 'x = 25 → décision'], [['0', '6', '3', '17', '25 > 17 : d ← 4'], ['4', '6', '5', '31', '25 < 31 : f ← 4'], ['4', '4', '4', '25', 'trouvé']]) +
      hP('Tableau de l\'exemple : <code>T = [3, 8, 12, 17, 25, 31, 40]</code>.')),
    Fsec('Comparer les deux méthodes',
      hT(['', 'Séquentielle', 'Dichotomique'], [
        ['Tableau', 'quelconque', '<b>trié</b>'],
        ['Comparaisons (n éléments)', 'jusqu\'à n', 'environ log₂(n)'],
        ['Pour n = 1000', 'jusqu\'à 1000', 'au plus ' + hEx('math.ceil(math.log2(1000))', '10', 'import math')],
        ['Résultat si absent', 'retourner <b>-1</b>', 'retourner <b>-1</b>'],
      ])),
  ],
  pieges: [
    'Dichotomie sur un tableau <b>non trié</b>.',
    'Condition mal ordonnée : <code>T[i] ≠ x et i &lt; n</code> lit <code>T[n]</code> (hors limites).',
    'Oublier <code>m ± 1</code> : la boucle ne se termine pas.',
    'Retourner <b>0</b> pour « absent » : 0 est un indice valide, on retourne -1.',
    'Mauvais indices de départ : d = 0 et f = n - 1 (pas 1 et n).',
    'Python : <code>(d + f) / 2</code> donne un réel, il faut <code>//</code>.',
  ],
});

Y('info-tri-bulles', {
  sections: [
    Fsec('Principe',
      hUL('On compare <b>deux éléments voisins</b> <code>T[i]</code> et <code>T[i + 1]</code> et on les échange si le bon ordre n\'est pas respecté.', 'Après chaque passage, <b>le plus grand élément est à sa place</b> (il « remonte » comme une bulle).', 'On s\'arrête quand un passage ne fait <b>aucun échange</b>.')),
    Fsec('Algorithme et Python',
      hDF(`Procédure tri_bulles (@T : Tab ; n : Entier)
Début
   Répéter
      echange ← Faux
      Pour i de 0 à n - 2 faire
         Si (T[i] > T[i + 1]) alors
            aux ← T[i]
            T[i] ← T[i + 1]
            T[i + 1] ← aux
            echange ← Vrai
         Fin Si
      Fin Pour
   Jusqu'à (echange = Faux)
Fin`, `def tri_bulles(T, n):
    echange = True
    while echange:
        echange = False
        for i in range(n - 1):
            if T[i] > T[i + 1]:
                aux = T[i]
                T[i] = T[i + 1]
                T[i + 1] = aux
                echange = True`)),
    Fsec('Passages sur T = [5, 2, 4, 1]',
      hTR(['Passage', 'Tableau après le passage', 'Échanges'], [['début', '5 2 4 1', '—'], ['1', '2 4 1 5', '3'], ['2', '2 1 4 5', '1'], ['3', '1 2 4 5', '1'], ['4', '1 2 4 5', '0 → arrêt']]) +
      hCk('etats([5, 2, 4, 1])', '[[2, 4, 1, 5], [2, 1, 4, 5], [1, 2, 4, 5], [1, 2, 4, 5]]', 'def etats(T):\n    T = list(T)\n    res = []\n    echange = True\n    while echange:\n        echange = False\n        for i in range(len(T) - 1):\n            if T[i] > T[i + 1]:\n                T[i], T[i + 1] = T[i + 1], T[i]\n                echange = True\n        res.append(list(T))\n    return res') +
      hP('<b>Complexité :</b> de l\'ordre de n² comparaisons ; meilleur cas (déjà trié) : n − 1 comparaisons. Pour trier en ordre décroissant, remplacer <code>&gt;</code> par <code>&lt;</code>. <b>Optimisation facultative</b> : après chaque passage le dernier élément est à sa place, donc on peut faire <code>n ← n - 1</code> et arrêter aussi quand <code>n = 1</code> (<code>Jusqu\'à (echange = Faux) ou (n = 1)</code>).')),
  ],
  pieges: [
    'Boucler jusqu\'à n - 1 : <code>T[i + 1]</code> sort du tableau (la boucle va jusqu\'à <b>n - 2</b>).',
    'Oublier la variable auxiliaire : <code>T[i] ← T[i+1]</code> puis <code>T[i+1] ← T[i]</code> perd une valeur.',
    'Oublier <code>echange ← Faux</code> au début de chaque passage.',
    'Trier des tableaux parallèles (noms, notes) sans échanger les deux.',
    'Écrire <code>&gt;=</code> au lieu de <code>&gt;</code> : échanges inutiles, boucle infinie avec des doublons.',
    'Confondre le tri (modifie T) et l\'affichage du tableau trié.',
  ],
});

Y('info-tri-selection', {
  sections: [
    Fsec('Principe',
      hUL('À chaque tour <code>i</code> : chercher la position <code>pmin</code> du <b>plus petit</b> élément de <code>T[i..n-1]</code>.', 'Puis <b>échanger</b> <code>T[i]</code> et <code>T[pmin]</code> : la case i contient sa valeur définitive.', 'Au plus <b>n - 1 échanges</b>, mais toujours n(n - 1)/2 comparaisons.')),
    Fsec('Algorithme et Python',
      hDF(`Procédure tri_selection (@T : Tab ; n : Entier)
Début
   Pour i de 0 à n - 2 faire
      pmin ← i
      Pour j de i + 1 à n - 1 faire
         Si (T[j] < T[pmin]) alors
            pmin ← j
         Fin Si
      Fin Pour
      Si (pmin ≠ i) alors
         aux ← T[i]
         T[i] ← T[pmin]
         T[pmin] ← aux
      Fin Si
   Fin Pour
Fin`, `def tri_selection(T, n):
    for i in range(n - 1):
        pmin = i
        for j in range(i + 1, n):
            if T[j] < T[pmin]:
                pmin = j
        if pmin != i:
            aux = T[i]
            T[i] = T[pmin]
            T[pmin] = aux`)),
    Fsec('Tours sur T = [4, 3, 1, 2, 5]',
      hTR(['Tour i', 'pmin', 'Tableau après échange'], [['début', '—', '4 3 1 2 5'], ['0', '2', '1 3 4 2 5'], ['1', '3', '1 2 4 3 5'], ['2', '3', '1 2 3 4 5'], ['3', '3', '1 2 3 4 5 (aucun échange)']]) +
      hCk('etats([4, 3, 1, 2, 5])', '[[1, 3, 4, 2, 5], [1, 2, 4, 3, 5], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5]]', 'def etats(T):\n    T = list(T)\n    res = []\n    for i in range(len(T) - 1):\n        p = i\n        for j in range(i + 1, len(T)):\n            if T[j] < T[p]:\n                p = j\n        T[i], T[p] = T[p], T[i]\n        res.append(list(T))\n    return res') +
      hP('Variantes : <b>décroissant</b> → chercher le maximum ; les <b>k plus petits</b> → s\'arrêter après k tours.') +
      hP('<b>1ʳᵉ méthode</b> : la recherche du minimum peut être confiée à une fonction <code>recherche_indice_min(T, start, n)</code> qui retourne l\'<b>indice</b> du plus petit élément entre <code>start</code> et <code>n - 1</code> ; la procédure fait alors <code>min ← recherche_indice_min(T, i, n)</code>, puis l\'échange si <code>i ≠ min</code>.')),
  ],
  pieges: [
    'Mémoriser la <b>valeur</b> du minimum au lieu de sa <b>position</b> : l\'échange devient impossible.',
    'Échanger <b>dans</b> la boucle intérieure (c\'est un tri différent, moins efficace).',
    'Oublier <code>pmin ← i</code> au début de chaque tour.',
    'Boucle extérieure jusqu\'à n - 1 (inutile) : elle va jusqu\'à <b>n - 2</b>.',
    'Boucle intérieure qui commence à i au lieu de i + 1.',
    'Croire que le tri est plus rapide sur un tableau déjà trié : il fait toujours les mêmes comparaisons.',
  ],
});

Y('info-tri-insertion', {
  sections: [
    Fsec('Principe',
      hUL('La partie gauche du tableau est <b>déjà triée</b> et grandit à chaque tour.', 'On prend <code>x = T[i]</code> et on cherche sa place en <b>décalant vers la droite</b> les éléments plus grands.', 'Puis on place <code>x</code> dans la case libérée : <code>T[j + 1] ← x</code>.')),
    Fsec('Algorithme et Python',
      hDF(`Procédure tri_insertion (@T : Tab ; n : Entier)
Début
   Pour i de 1 à n - 1 faire
      x ← T[i]
      j ← i - 1
      Tant que (j >= 0) et (T[j] > x) faire
         T[j + 1] ← T[j]
         j ← j - 1
      Fin Tant que
      T[j + 1] ← x
   Fin Pour
Fin`, `def tri_insertion(T, n):
    for i in range(1, n):
        x = T[i]
        j = i - 1
        while j >= 0 and T[j] > x:
            T[j + 1] = T[j]
            j = j - 1
        T[j + 1] = x`) + hBox('Condition : (j >= 0) et (T[j] > x), dans cet ordre')),
    Fsec('Tours sur T = [5, 2, 4, 6, 1]',
      hTR(['Tour i', 'x', 'Tableau après insertion'], [['début', '—', '5 2 4 6 1'], ['1', '2', '2 5 4 6 1'], ['2', '4', '2 4 5 6 1'], ['3', '6', '2 4 5 6 1'], ['4', '1', '1 2 4 5 6']]) +
      hCk('etats([5, 2, 4, 6, 1])', '[[2, 5, 4, 6, 1], [2, 4, 5, 6, 1], [2, 4, 5, 6, 1], [1, 2, 4, 5, 6]]', 'def etats(T):\n    T = list(T)\n    res = []\n    for i in range(1, len(T)):\n        x = T[i]\n        j = i - 1\n        while j >= 0 and T[j] > x:\n            T[j + 1] = T[j]\n            j = j - 1\n        T[j + 1] = x\n        res.append(list(T))\n    return res') +
      hT(['Cas', 'Coût'], [['Tableau déjà trié', 'environ n comparaisons (très rapide)'], ['Tableau presque trié', 'très rapide'], ['Pire cas (ordre inverse)', 'de l\'ordre de n² décalages']])),
  ],
  pieges: [
    'Oublier de sauvegarder <code>x</code> avant de décaler : sa valeur est écrasée.',
    'Écrire <code>T[j] ← x</code> au lieu de <code>T[j + 1] ← x</code>.',
    'Condition mal ordonnée : <code>T[j] &gt; x et j &gt;= 0</code> lit <code>T[-1]</code>.',
    'Oublier <code>j ← j - 1</code> : boucle infinie.',
    'Commencer la boucle extérieure à i = 0 (l\'élément 0 est déjà « trié »).',
    'Échanger au lieu de décaler : fonctionne mais fait trois fois plus d\'écritures.',
  ],
});

Y('info-bac-matrices', {
  sections: [
    Fsec('Matrice : tableau à deux dimensions',
      hP('Une matrice de <b>n lignes</b> et <b>m colonnes</b> : <code>M[i, j]</code> est la case de la ligne <code>i</code> (0 à n - 1) et de la colonne <code>j</code> (0 à m - 1). En Python : <code>M[i][j]</code>.') +
      hDF(`TDNT : Mat = tableau de 10 lignes * 20 colonnes d'entiers
TDO : M : Mat
Pour i de 0 à 2 faire
   Pour j de 0 à 3 faire
      Lire(M[i, j])
   Fin Pour
Fin Pour`, `M = [[0] * 4 for i in range(3)]
for i in range(3):
    for j in range(4):
        M[i][j] = int(input())`) +
      hP('Avec <code>M = [[1, 2, 3], [4, 5, 6]]</code> : ' + hEx('M[1][2]', '6', 'M = [[1, 2, 3], [4, 5, 6]]') + ' ; ' + hEx('len(M)', '2', 'M = [[1, 2, 3], [4, 5, 6]]') + ' (lignes) ; ' + hEx('len(M[0])', '3', 'M = [[1, 2, 3], [4, 5, 6]]') + ' (colonnes).')),
    Fsec('Parcours et calculs',
      hT(['Calcul', 'Méthode', 'Exemple'], [
        ['Parcours complet', 'boucle des lignes, <b>boucle des colonnes à l\'intérieur</b>', '—'],
        ['Somme d\'une ligne i', hCode('s ← 0 ; Pour j … s ← s + M[i, j]'), hEx('sum(M[0])', '6', 'M = [[1, 2, 3], [4, 5, 6]]')],
        ['Somme d\'une colonne j', hCode('s ← s + M[i, j]  (i varie)'), hEx('sum(M[i][1] for i in range(2))', '7', 'M = [[1, 2, 3], [4, 5, 6]]')],
        ['Diagonale principale', 'cases où <b>i = j</b>', hEx('sum(A[i][i] for i in range(2))', '5', 'A = [[1, 2], [3, 4]]')],
        ['Diagonale secondaire', 'cases où <b>i + j = n - 1</b>', hEx('sum(A[i][1 - i] for i in range(2))', '5', 'A = [[1, 2], [3, 4]]')],
        ['Transposée', hCode('T[j, i] = M[i, j]'), hEx('[list(c) for c in zip(*M)]', '[[1, 4], [2, 5], [3, 6]]', 'M = [[1, 2, 3], [4, 5, 6]]')],
      ])),
    Fsec('Modèle : somme de chaque ligne',
      hDF(`Pour i de 0 à n - 1 faire
   s ← 0
   Pour j de 0 à m - 1 faire
      s ← s + M[i, j]
   Fin Pour
   Écrire("Ligne ", i, " : ", s)
Fin Pour`, `for i in range(n):
    s = 0
    for j in range(m):
        s = s + M[i][j]
    print("Ligne", i, ":", s)`) + hP('Le <code>s ← 0</code> se place <b>dans la boucle extérieure</b>, avant la boucle des colonnes.')),
  ],
  pieges: [
    'Créer la matrice avec <code>[[0] * m] * n</code> : toutes les lignes sont <b>la même liste</b> ; il faut <code>[[0] * m for i in range(n)]</code>.',
    'Inverser <code>i</code> et <code>j</code> (lignes et colonnes).',
    'Initialiser la somme hors de la boucle extérieure.',
    'Dépasser <code>n - 1</code> ou <code>m - 1</code> : <code>IndexError</code>.',
    'Diagonale secondaire : confondre <code>i + j = n - 1</code> avec <code>i = j</code>.',
    'Parcourir avec une seule boucle : il en faut deux.',
  ],
});

Y('info-bases', {
  sections: [
    Fsec('Les bases de numération',
      hT(['Base', 'Chiffres', 'Préfixe Python', 'Exemple'], [
        ['Décimal (10)', '0 à 9', '—', '25'],
        ['Binaire (2)', '0 et 1', hCode('0b'), hEx('bin(25)', '"0b11001"')],
        ['Octal (8)', '0 à 7', hCode('0o'), hEx('oct(25)', '"0o31"')],
        ['Hexadécimal (16)', '0 à 9 puis A à F', hCode('0x'), hEx('hex(255)', '"0xff"')],
      ]) +
      hT(['A', 'B', 'C', 'D', 'E', 'F'], [['10', '11', '12', '13', '14', '15']])),
    Fsec('Vers le décimal : poids des chiffres',
      hP('Chaque chiffre vaut <b>chiffre × baseᵖᵒˢⁱᵗⁱᵒⁿ</b> (position comptée depuis la droite, à partir de 0). Exemple : 11001₂ = 1×16 + 1×8 + 0×4 + 0×2 + 1×1 = ' + hEx('16 + 8 + 1', '25') + '.') +
      hDF(`s ← 0
Pour i de 0 à long(ch) - 1 faire
   s ← s * 2 + valeur(ch[i])
Fin Pour`, `s = 0
for c in ch:
    s = s * 2 + int(c)`, ['Méthode de Horner (binaire)', 'Python']) +
      hP('Python : ' + hEx('int("11001", 2)', '25') + ' ; ' + hEx('int("FF", 16)', '255') + ' ; ' + hEx('int("31", 8)', '25') + '.')),
    Fsec('Depuis le décimal : divisions successives',
      hDF(`ch ← ""
Tant que (n ≠ 0) faire
   ch ← convch(n mod 2) + ch
   n ← n div 2
Fin Tant que`, `ch = ""
while n != 0:
    ch = str(n % 2) + ch
    n = n // 2`) +
      hTR(['n', 'n mod 2 (reste)', 'n div 2'], [['25', '1', '12'], ['12', '0', '6'], ['6', '0', '3'], ['3', '1', '1'], ['1', '1', '0']]) +
      hP('On lit les restes <b>de bas en haut</b> : 25 = 11001₂. Pour une base b, on divise par b.')),
    Fsec('Les nombres réels en base b',
      hP('Après la virgule, les poids sont <b>1/b, 1/b², 1/b³…</b> : ' + hEx('4 + 1 + 1 / 2 + 1 / 4', '5.75') + ' pour (101,11)₂ ; ' + hEx('2 * 16 + 11 + 8 / 16', '43.5') + ' pour (2B,8)₁₆.') +
      hT(['Caractère', 'Valeur', 'Python'], [['"0" à "9"', 'Ord(c) - 48', hEx('ord("7") - 48', '7')], ['"A" à "F"', 'Ord(c) - 55', hEx('ord("F") - 55', '15')]])),
    Fsec('Passer d\'une base à l\'autre sans calculer',
      hT(['Conversion', 'Méthode', 'Exemple'], [
        ['Binaire → hexadécimal', 'groupes de <b>4 bits</b> depuis la droite', hEx('hex(int("11111111", 2))', '"0xff"')],
        ['Binaire → octal', 'groupes de <b>3 bits</b> depuis la droite', hEx('oct(int("111101", 2))', '"0o75"')],
        ['Hexadécimal → binaire', 'chaque chiffre → 4 bits', hEx('bin(int("A3", 16))', '"0b10100011"')],
      ]) + hP('Exemple : 1010 0011₂ = A3₁₆ car 1010 = A et 0011 = 3. D\'une base b1 à une base b2 <b>sans raccourci</b> : on passe par la base 10, <code>conv_10_b(conv_b_10(ch, b1), b2)</code>.')),
  ],
  pieges: [
    'Lire les restes de haut en bas au lieu de <b>de bas en haut</b>.',
    'Confondre les lettres <b>A à F</b> avec 10 à 15 (A = 10, F = 15).',
    'Regrouper les bits depuis la <b>gauche</b> au lieu de la droite.',
    'Oublier le cas <b>n = 0</b> (la boucle ne s\'exécute pas : le résultat est vide au lieu de "0").',
    'Oublier que <code>bin()</code>, <code>hex()</code> ajoutent un préfixe (<code>0b</code>, <code>0x</code>).',
    'Utiliser <code>int("101")</code> sans la base : lu en décimal (101 au lieu de 5).',
  ],
});

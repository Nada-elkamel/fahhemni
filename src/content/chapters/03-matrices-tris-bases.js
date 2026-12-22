Z('info-bac-matrices', {
  title: 'Les tableaux à deux dimensions', min: 45,
  blocks: [
    B(`Qu'est-ce qu'une matrice ?`,
      hP(`Un tableau à une dimension est une <b>ligne</b> de cases. Pour ranger les notes de 4 élèves dans 3 matières, on a besoin d'un <b>tableau à deux dimensions</b> (une <b>matrice</b>) : des <b>lignes</b> (les élèves) et des <b>colonnes</b> (les matières).`,
        `Chaque case est repérée par <b>deux indices</b> : <code>M[i, j]</code> est la case de la ligne <b>i</b> et de la colonne <b>j</b>. Les indices commencent à 0.`) +
      hTR(['', 'colonne 0', 'colonne 1', 'colonne 2'], [['ligne 0', '12', '15', '9'], ['ligne 1', '8', '14', '17'], ['ligne 2', '16', '11', '13'], ['ligne 3', '10', '10', '18']]) +
      hP(`Ici <code>M[1, 2] = 17</code> (ligne 1, colonne 2). Cette matrice a <b>4 lignes</b> et <b>3 colonnes</b>.`),
      'idea', 'المصفوفة كيما جدول الأعداد في كراس: سطر وعمود. M[i, j] يعني السطر i والعمود j. السطر الأول والعمود الأول نمرتهم 0.'),
    B(`Déclaration et création`,
      hD(`TDNT :
   Mat = tableau de 10 lignes * 20 colonnes d'entiers
TDO :
   M : Mat

M[1, 2] ← 17
Écrire(M[1, 2])`, `n = 4                       # nombre de lignes
m = 3                       # nombre de colonnes
M = [[0] * m for i in range(n)]

M[1][2] = 17
print(M[1][2])`) +
      hP(`En Python, une matrice est une <b>liste de listes</b> : <code>M[i]</code> est la ligne i, et <code>M[i][j]</code> est la case. Chaque ligne doit être une liste <b>différente</b> (voir « le piège de la copie » plus bas). Les dimensions du TDNT (10 × 20) sont des <b>maximums</b> : on travaille seulement sur les <code>n</code> lignes et <code>m</code> colonnes réellement saisies.`),
      'trick', 'في Python: M[i][j] بجوج crochets. وفي الخوارزمية: M[i, j] بفاصلة. نفس المعنى، الكتابة برك تتغيّر.'),
    B(`Parcourir une matrice : deux boucles imbriquées`,
      hP(`On utilise une boucle <b>sur les lignes</b>, et à l'intérieur une boucle <b>sur les colonnes</b>. La boucle intérieure se termine entièrement à chaque tour de la boucle extérieure.`) +
      hD(`Pour i de 0 à n - 1 faire
   Pour j de 0 à m - 1 faire
      Écrire("M[", i, ",", j, "] = ")
      Lire(M[i, j])
   Fin Pour
Fin Pour

Pour i de 0 à n - 1 faire
   Pour j de 0 à m - 1 faire
      Écrire(M[i, j], " ")
   Fin Pour
   Écrire_ligne()
Fin Pour`, `M = []
for i in range(n):
    ligne = []
    for j in range(m):
        ligne.append(int(input()))
    M.append(ligne)

for i in range(n):
    for j in range(m):
        print(M[i][j], end=" ")
    print()`, ['Remplir puis afficher ligne par ligne', 'Python']),
      'trick', 'الboucle الخارجية للسطور (i)، والداخلية للأعمدة (j). كل مرة تكمّل سطر نرجعو لسطر جديد (Écrire_ligne / print()).'),
    B(`Sommes par ligne et par colonne`,
      hP(`La somme d'une ligne parcourt les colonnes pour un i fixé ; la somme d'une colonne parcourt les lignes pour un j fixé.`) +
      hD(`Pour i de 0 à n - 1 faire
   s ← 0
   Pour j de 0 à m - 1 faire
      s ← s + M[i, j]
   Fin Pour
   Écrire("Ligne ", i, " : ", s)
Fin Pour

Pour j de 0 à m - 1 faire
   s ← 0
   Pour i de 0 à n - 1 faire
      s ← s + M[i, j]
   Fin Pour
   Écrire("Colonne ", j, " : ", s)
Fin Pour`, `for i in range(n):
    s = 0
    for j in range(m):
        s = s + M[i][j]
    print("Ligne", i, ":", s)

for j in range(m):
    s = 0
    for i in range(n):
        s = s + M[i][j]
    print("Colonne", j, ":", s)`) +
      hP(`Remarque importante : <code>s ← 0</code> est placé <b>avant la boucle intérieure</b>, à l'intérieur de la boucle extérieure : il faut une nouvelle somme pour chaque ligne.`),
      'warn', 'الـ s ← 0 لازم يكون داخل الboucle الخارجية وقبل الداخلية، باش كل سطر يبدا بمجموع جديد.'),
    B(`Matrice carrée et diagonales`,
      hP(`Une matrice <b>carrée</b> a autant de lignes que de colonnes (n × n). Elle a deux diagonales :`) +
      hUL(`la <b>diagonale principale</b> : les cases où <b>i = j</b> (<code>M[0,0], M[1,1], …</code>) ;`, `la <b>diagonale secondaire</b> : les cases où <b>i + j = n − 1</b> (<code>M[0,n-1], M[1,n-2], …</code>).`) +
      hD(`dp ← 0
ds ← 0
Pour i de 0 à n - 1 faire
   dp ← dp + M[i, i]
   ds ← ds + M[i, n - 1 - i]
Fin Pour`, `dp = 0
ds = 0
for i in range(n):
    dp = dp + M[i][i]
    ds = ds + M[i][n - 1 - i]`) +
      hP(`Une seule boucle suffit : on n'a pas besoin de parcourir toutes les cases pour les diagonales.`),
      'trick', 'الdiagonale principale: i = j. الثانوية: i + j = n-1. وحدة تكفي بboucle واحدة، موش بجوج.'),
    B(`Transposée et matrice symétrique`,
      hP(`La <b>transposée</b> d'une matrice n × m est la matrice m × n obtenue en échangeant lignes et colonnes : <code>T[j, i] = M[i, j]</code>. Une matrice carrée est <b>symétrique</b> si <code>M[i, j] = M[j, i]</code> pour toutes ses cases.`) +
      hD(`Fonction symetrique (M : Mat ; n : Entier) : Booléen
TDO : i, j : Entier
Début
   Pour i de 0 à n - 1 faire
      Pour j de 0 à n - 1 faire
         Si (M[i, j] ≠ M[j, i]) alors
            Retourner Faux
         Fin Si
      Fin Pour
   Fin Pour
   Retourner Vrai
Fin`, `def symetrique(M, n):
    for i in range(n):
        for j in range(n):
            if M[i][j] != M[j][i]:
                return False
    return True

# transposée d'une matrice n x m
def transposee(M, n, m):
    T = [[0] * n for j in range(m)]
    for i in range(n):
        for j in range(m):
            T[j][i] = M[i][j]
    return T`),
      'idea', 'الtransposée: نبدّلو السطور بالأعمدة. السطر الأول يولي العمود الأول. المصفوفة متناظرة كان تساوي transposée متاعها.'),
    B(`Le piège de la copie en Python`,
      hP(`Pour créer une matrice de zéros, n'écris <b>jamais</b> <code>[[0] * m] * n</code> : toutes les lignes seraient la <b>même</b> liste, et modifier une case modifierait toutes les lignes !`) +
      hD(`// Les lignes sont indépendantes :
Pour i de 0 à n - 1 faire
   Pour j de 0 à m - 1 faire
      M[i, j] ← 0
   Fin Pour
Fin Pour`, `# FAUX : toutes les lignes sont la même liste
M = [[0] * 3] * 2
M[0][0] = 5
print(M)             # [[5, 0, 0], [5, 0, 0]]

# JUSTE : une nouvelle liste par ligne
M = [[0] * 3 for i in range(2)]
M[0][0] = 5
print(M)             # [[5, 0, 0], [0, 0, 0]]`, ['En algorithmique, le problème ne se pose pas', 'Python']),
      'warn', 'الغلطة الأخطر في Python: [[0]*m]*n تعمل نفس السطر n مرات. استعمل دايما for داخل list.'),
    B(`Erreurs fréquentes`,
      hUL(`<b>Inverser i et j</b> : <code>M[j][i]</code> au lieu de <code>M[i][j]</code>, ou confondre n (lignes) et m (colonnes).`, `Initialiser la somme d'une ligne <b>hors</b> de la boucle extérieure.`, `Dépasser les bornes : lignes de 0 à n − 1, colonnes de 0 à m − 1.`, `Créer la matrice avec <code>[[0] * m] * n</code>.`, `Pour une matrice non carrée, utiliser un seul n pour les deux boucles.`),
      'warn', 'سؤال دايما: السطور n والأعمدة m. الboucle الخارجية على n والداخلية على m. كان تلخبط بيناتهم تخرج من الحدود.'),
  ],
  ex: [
    hX('Débutant', hP(`Lis les 9 éléments d'une matrice 3 × 3 (ligne par ligne) puis affiche la matrice sous forme de tableau (une ligne par ligne de la matrice).`),
`Algorithme Matrice
TDNT : Mat = tableau de 10 lignes * 10 colonnes d'entiers
TDO : M : Mat ; i, j : Entier
Début
   Pour i de 0 à 2 faire
      Pour j de 0 à 2 faire
         Lire(M[i, j])
      Fin Pour
   Fin Pour
   Pour i de 0 à 2 faire
      Pour j de 0 à 2 faire
         Écrire(M[i, j], " ")
      Fin Pour
      Écrire_ligne()
   Fin Pour
Fin`,
`M = []
for i in range(3):
    ligne = []
    for j in range(3):
        ligne.append(int(input()))
    M.append(ligne)
for i in range(3):
    for j in range(3):
        print(M[i][j], end=" ")
    print()`,
      { io: [['1\n2\n3\n4\n5\n6\n7\n8\n9\n', '1 2 3\n4 5 6\n7 8 9']] }),
    hX('Débutant', hP(`Lis n et m puis une matrice n × m. Affiche la somme de chaque ligne, puis la somme de chaque colonne.`),
`Algorithme Sommes
TDNT : Mat = tableau de 10 lignes * 10 colonnes d'entiers
TDO : M : Mat ; n, m, i, j, s : Entier
Début
   Lire(n)
   Lire(m)
   Pour i de 0 à n - 1 faire
      Pour j de 0 à m - 1 faire
         Lire(M[i, j])
      Fin Pour
   Fin Pour
   Pour i de 0 à n - 1 faire
      s ← 0                          // une somme nouvelle pour chaque ligne
      Pour j de 0 à m - 1 faire
         s ← s + M[i, j]
      Fin Pour
      Écrire("Ligne ", i, " : ", s)
   Fin Pour
   Pour j de 0 à m - 1 faire
      s ← 0
      Pour i de 0 à n - 1 faire
         s ← s + M[i, j]
      Fin Pour
      Écrire("Colonne ", j, " : ", s)
   Fin Pour
Fin`,
`n = int(input())
m = int(input())
M = []
for i in range(n):
    ligne = []
    for j in range(m):
        ligne.append(int(input()))
    M.append(ligne)
for i in range(n):
    s = 0                            # une somme nouvelle pour chaque ligne
    for j in range(m):
        s = s + M[i][j]
    print("Ligne", i, ":", s)
for j in range(m):
    s = 0
    for i in range(n):
        s = s + M[i][j]
    print("Colonne", j, ":", s)`,
      { io: [['2\n3\n1\n2\n3\n4\n5\n6\n', 'Ligne 0 : 6\nLigne 1 : 15\nColonne 0 : 5\nColonne 1 : 7\nColonne 2 : 9']] }),
    hX('Maîtrise', hP(`Lis une matrice carrée n × n. Affiche la somme de sa diagonale principale et celle de sa diagonale secondaire.`),
`Algorithme Diagonales
TDNT : Mat = tableau de 10 lignes * 10 colonnes d'entiers
TDO : M : Mat ; n, i, j, dp, ds : Entier
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Pour j de 0 à n - 1 faire
         Lire(M[i, j])
      Fin Pour
   Fin Pour
   dp ← 0
   ds ← 0
   Pour i de 0 à n - 1 faire
      dp ← dp + M[i, i]               // i = j
      ds ← ds + M[i, n - 1 - i]       // i + j = n - 1
   Fin Pour
   Écrire("Diagonale principale : ", dp)
   Écrire("Diagonale secondaire : ", ds)
Fin`,
`n = int(input())
M = []
for i in range(n):
    ligne = []
    for j in range(n):
        ligne.append(int(input()))
    M.append(ligne)
dp = 0
ds = 0
for i in range(n):
    dp = dp + M[i][i]              # i = j
    ds = ds + M[i][n - 1 - i]      # i + j = n - 1
print("Diagonale principale :", dp)
print("Diagonale secondaire :", ds)`,
      { io: [['3\n1\n2\n3\n4\n5\n6\n7\n8\n9\n', 'Diagonale principale : 15\nDiagonale secondaire : 15'], ['2\n1\n2\n3\n4\n', 'Diagonale principale : 5\nDiagonale secondaire : 5'], ['3\n1\n0\n0\n0\n2\n0\n0\n0\n9\n', 'Diagonale principale : 12\nDiagonale secondaire : 2']] }),
    hX('Maîtrise', hP(`Écris la fonction <code>transposee(M, n, m)</code> qui retourne la transposée d'une matrice n × m, et la fonction <code>est_symetrique(M, n)</code> qui dit si une matrice carrée est symétrique.`),
`Fonction transposee (M : Mat ; n, m : Entier) : Mat
TDO : T : Mat ; i, j : Entier
Début
   Pour i de 0 à n - 1 faire
      Pour j de 0 à m - 1 faire
         T[j, i] ← M[i, j]          // lignes et colonnes échangées
      Fin Pour
   Fin Pour
   Retourner T
Fin

Fonction est_symetrique (M : Mat ; n : Entier) : Booléen
TDO : i, j : Entier
Début
   Pour i de 0 à n - 1 faire
      Pour j de 0 à n - 1 faire
         Si (M[i, j] ≠ M[j, i]) alors
            Retourner Faux
         Fin Si
      Fin Pour
   Fin Pour
   Retourner Vrai
Fin`,
`def transposee(M, n, m):
    T = [[0] * n for j in range(m)]
    for i in range(n):
        for j in range(m):
            T[j][i] = M[i][j]          # lignes et colonnes échangées
    return T

def est_symetrique(M, n):
    for i in range(n):
        for j in range(n):
            if M[i][j] != M[j][i]:
                return False
    return True`,
      { test: `M = [[1, 2, 3], [4, 5, 6]]
assert transposee(M, 2, 3) == [[1, 4], [2, 5], [3, 6]]
assert transposee([[7]], 1, 1) == [[7]]
assert est_symetrique([[1, 2], [2, 5]], 2)
assert not est_symetrique([[1, 2], [3, 5]], 2)
assert est_symetrique([[4]], 1)
print("ok")` }),
  ],
  fiche: F([`Matrice : tableau à deux dimensions, M[i, j] = ligne i, colonne j (Python : M[i][j])`, `n lignes (0 à n − 1), m colonnes (0 à m − 1)`, `Parcours : boucle des lignes, boucle des colonnes à l'intérieur`, `Somme d'une ligne : s ← 0 avant la boucle des colonnes`, `Diagonale principale : i = j ; secondaire : i + j = n − 1`, `Transposée : T[j, i] = M[i, j]`, `Python : M = [[0] * m for i in range(n)]`], `M[i][j], 0 ≤ i < n, 0 ≤ j < m`, [`[[0] * m] * n`, `Inverser i et j`, `Somme initialisée hors de la boucle extérieure`, `Dépasser n − 1 ou m − 1`]),
});

Z('info-tri-bulles', {
  title: 'Le tri à bulles', min: 40,
  blocks: [
    B(`Trier : pourquoi et comment ?`,
      hP(`Trier un tableau, c'est ranger ses éléments par ordre croissant (ou décroissant). Un tableau trié permet de <b>chercher</b> beaucoup plus vite (recherche dichotomique), d'afficher un classement, de trouver une médiane…`,
        `Il existe beaucoup d'algorithmes de tri. Les trois du programme (bulles, sélection, insertion) sont simples, et ont tous une complexité de l'ordre de <b>n²</b> opérations.`),
      'idea', 'الtri يخلّي التابلو مرتب. وكيف يكون مرتب، البحث يولي أسرع برشا.'),
    B(`Le principe du tri à bulles`,
      hP(`On compare les éléments <b>voisins deux à deux</b>, de gauche à droite. Si deux voisins sont dans le mauvais ordre (T[i] &gt; T[i+1]), on les <b>échange</b>. Après un passage complet, le plus grand élément est arrivé tout à droite : il a « remonté » comme une bulle.`,
        `On recommence tant qu'au moins un échange a eu lieu pendant le passage : quand un passage complet ne fait aucun échange, le tableau est trié.`) +
      hP(`<b>Un passage</b> sur [5, 2, 4, 1] :`) +
      hTR(['Comparaison', 'Tableau avant', 'Action', 'Tableau après'], [['T[0] et T[1] : 5 > 2', '5 2 4 1', 'échange', '2 5 4 1'], ['T[1] et T[2] : 5 > 4', '2 5 4 1', 'échange', '2 4 5 1'], ['T[2] et T[3] : 5 > 1', '2 4 5 1', 'échange', '2 4 1 5']]),
      'trick', 'كيما الفقاقيع في الماء: الأكبر يطلع للآخر. بعد كل دورة، أكبر عنصر يوصل لبلاصتو النهائية.'),
    B(`L'algorithme`,
      hP(`L'échange de deux cases utilise une variable auxiliaire <b>aux</b>. La variable booléenne <b>echange</b> mémorise si le passage a modifié le tableau.`) +
      hD(`Procédure tri_bulles (@T : Tab ; n : Entier)
TDO : i, aux : Entier ; echange : Booléen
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
                echange = True`) +
      hP(`La boucle Pour va de 0 à <b>n − 2</b> car on compare T[i] à T[i + 1] : pour i = n − 1, T[i + 1] n'existerait pas.`),
      'warn', 'الboucle تمشي حتى n-2 موش n-1، علاش؟ خاطر نقارن T[i] مع T[i+1]. كان وصلت n-1، T[n] ما موجودة.'),
    B(`Exemple complet pas à pas`,
      hP(`Tri de [5, 2, 4, 1] : trois passages avec échanges, puis un passage de vérification sans échange.`) +
      hTR(['Passage', 'Tableau à la fin du passage', 'Échanges'], [['1', '2 4 1 5', '3'], ['2', '2 1 4 5', '1'], ['3', '1 2 4 5', '1'], ['4', '1 2 4 5', '0 : fin']]) +
      hP(`Remarque : après le passage 1, le 5 est à sa place ; après le passage 2, le 4 aussi. Le dernier passage ne fait aucun échange : <code>echange</code> reste Faux et la boucle s'arrête.`),
      'idea', 'الدورة الأخيرة ما فيها حتى تبديل. هكا نعرفو التابلو مرتب ونوقفو.'),
    B(`Ordre décroissant et optimisation`,
      hUL(`<b>Ordre décroissant</b> : il suffit de remplacer la comparaison <code>T[i] &gt; T[i + 1]</code> par <code>T[i] &lt; T[i + 1]</code>.`, `<b>Optimisation</b> : après chaque passage, la dernière case est définitive ; on peut réduire la zone parcourue (<code>n ← n − 1</code>) pour gagner du temps.`, `<b>Tableaux parallèles</b> : pour trier des noms selon leurs notes, on échange en même temps les deux cases correspondantes des deux tableaux.`) +
      hD(`Pour i de 0 à n - 2 faire
   Si (T[i] < T[i + 1]) alors    // décroissant
      aux ← T[i]
      T[i] ← T[i + 1]
      T[i + 1] ← aux
   Fin Si
Fin Pour`, `for i in range(n - 1):
    if T[i] < T[i + 1]:           # décroissant
        T[i], T[i + 1] = T[i + 1], T[i]`),
      'trick', 'باش تقلب الترتيب بدّل > بـ <. وكان تحب تبدّل في تابلوين مع بعض (أسماء ونقاط)، بدّل الجوج في نفس الوقت.'),
    B(`Complexité`,
      hP(`Un passage fait <b>n − 1 comparaisons</b>. Dans le pire cas (tableau trié à l'envers), il faut environ <b>n</b> passages : de l'ordre de <b>n²</b> comparaisons. Dans le meilleur cas (tableau déjà trié), un seul passage suffit : n − 1 comparaisons, aucun échange.`) +
      hTR(['Taille n', '10', '100', '1 000'], [['Comparaisons (pire cas) ≈ n²/2', '50', '5 000', '500 000']]) +
      hP(`C'est pourquoi on n'utilise pas ces tris sur de très grands tableaux. Python possède une fonction de tri très rapide : <code>T.sort()</code>, mais le programme demande de savoir écrire l'algorithme soi-même.`),
      'idea', 'tri à bulles بسيط أما بطيء على التوابل الكبار: n مرتين n. ما نستعملوهش على ملايين العناصر.'),
    B(`Erreurs fréquentes`,
      hUL(`Boucler jusqu'à <code>n - 1</code> : <code>T[i + 1]</code> sort du tableau.`, `Oublier la variable <b>aux</b> : <code>T[i] ← T[i + 1]</code> puis <code>T[i + 1] ← T[i]</code> écrase une valeur.`, `Ne pas remettre <code>echange ← Faux</code> au début de chaque passage.`, `Placer <code>echange ← Vrai</code> en dehors du <code>Si</code>.`, `Se tromper de sens de comparaison (croissant / décroissant).`),
      'warn', 'الغلط الأكبر: نسيان aux. كان تكتب T[i] ← T[i+1] مباشرة، القيمة الأولى تضيع وتولي نفس الرقم جوج مرات.'),
  ],
  ex: [
    hX('Débutant', hP(`Lis n puis n entiers. Trie-les par ordre <b>croissant</b> avec le tri à bulles, puis affiche le tableau trié.`),
`Algorithme TriCroissant
TDO : T : Tab ; n, i, aux : Entier ; echange : Booléen
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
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
   Pour i de 0 à n - 1 faire
      Écrire(T[i], " ")
   Fin Pour
Fin`,
`n = int(input())
T = []
for i in range(n):
    T.append(int(input()))
echange = True
while echange:
    echange = False
    for i in range(n - 1):
        if T[i] > T[i + 1]:
            aux = T[i]
            T[i] = T[i + 1]
            T[i + 1] = aux
            echange = True
for i in range(n):
    print(T[i], end=" ")
print()`,
      { io: [['5\n5\n2\n4\n1\n3\n', '1 2 3 4 5'], ['1\n7\n', '7'], ['4\n3\n3\n1\n2\n', '1 2 3 3']] }),
    hX('Débutant', hP(`Modifie le programme précédent pour trier par ordre <b>décroissant</b>.`),
`Algorithme TriDecroissant
TDO : T : Tab ; n, i, aux : Entier ; echange : Booléen
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
   Répéter
      echange ← Faux
      Pour i de 0 à n - 2 faire
         Si (T[i] < T[i + 1]) alors       // seul changement : < au lieu de >
            aux ← T[i]
            T[i] ← T[i + 1]
            T[i + 1] ← aux
            echange ← Vrai
         Fin Si
      Fin Pour
   Jusqu'à (echange = Faux)
   Pour i de 0 à n - 1 faire
      Écrire(T[i], " ")
   Fin Pour
Fin`,
`n = int(input())
T = []
for i in range(n):
    T.append(int(input()))
echange = True
while echange:
    echange = False
    for i in range(n - 1):
        if T[i] < T[i + 1]:           # seul changement : < au lieu de >
            aux = T[i]
            T[i] = T[i + 1]
            T[i + 1] = aux
            echange = True
for i in range(n):
    print(T[i], end=" ")
print()`,
      { io: [['5\n5\n2\n4\n1\n3\n', '5 4 3 2 1'], ['3\n1\n9\n4\n', '9 4 1']] }),
    hX('Maîtrise', hP(`Trie un tableau avec le tri à bulles et affiche le <b>nombre de passages</b> (y compris le dernier, sans échange) et le <b>nombre d'échanges</b> effectués.`),
`Algorithme Statistiques
TDO : T : Tab ; n, i, aux, passages, echanges : Entier ; echange : Booléen
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
   passages ← 0
   echanges ← 0
   Répéter
      echange ← Faux
      passages ← passages + 1
      Pour i de 0 à n - 2 faire
         Si (T[i] > T[i + 1]) alors
            aux ← T[i]
            T[i] ← T[i + 1]
            T[i + 1] ← aux
            echange ← Vrai
            echanges ← echanges + 1
         Fin Si
      Fin Pour
   Jusqu'à (echange = Faux)
   Écrire("Passages : ", passages)
   Écrire("Échanges : ", echanges)
Fin`,
`n = int(input())
T = []
for i in range(n):
    T.append(int(input()))
passages = 0
echanges = 0
echange = True
while echange:
    echange = False
    passages = passages + 1
    for i in range(n - 1):
        if T[i] > T[i + 1]:
            aux = T[i]
            T[i] = T[i + 1]
            T[i + 1] = aux
            echange = True
            echanges = echanges + 1
print("Passages :", passages)
print("Échanges :", echanges)`,
      { io: [['4\n5\n2\n4\n1\n', 'Passages : 4\nÉchanges : 5'], ['3\n1\n2\n3\n', 'Passages : 1\nÉchanges : 0']] }),
    hX('Maîtrise', hP(`On lit n élèves (un nom puis une note entière pour chacun). Affiche le classement : les élèves par note <b>décroissante</b>, au format « nom : note ». Utilise deux tableaux parallèles et échange-les en même temps.`),
`Algorithme Classement
TDO : noms : Tableau de 30 Chaîne ; notes : Tab ; n, i, aux : Entier ; nom_aux : Chaîne ; echange : Booléen
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(noms[i])
      Lire(notes[i])
   Fin Pour
   Répéter
      echange ← Faux
      Pour i de 0 à n - 2 faire
         Si (notes[i] < notes[i + 1]) alors
            aux ← notes[i]                 // on échange les DEUX tableaux
            notes[i] ← notes[i + 1]
            notes[i + 1] ← aux
            nom_aux ← noms[i]
            noms[i] ← noms[i + 1]
            noms[i + 1] ← nom_aux
            echange ← Vrai
         Fin Si
      Fin Pour
   Jusqu'à (echange = Faux)
   Pour i de 0 à n - 1 faire
      Écrire(noms[i], " : ", notes[i])
   Fin Pour
Fin`,
`n = int(input())
noms = []
notes = []
for i in range(n):
    noms.append(input())
    notes.append(int(input()))
echange = True
while echange:
    echange = False
    for i in range(n - 1):
        if notes[i] < notes[i + 1]:
            aux = notes[i]                 # on échange les DEUX tableaux
            notes[i] = notes[i + 1]
            notes[i + 1] = aux
            nom_aux = noms[i]
            noms[i] = noms[i + 1]
            noms[i + 1] = nom_aux
            echange = True
for i in range(n):
    print(noms[i], ":", notes[i])`,
      { io: [['3\nAya\n15\nSami\n12\nNour\n17\n', 'Nour : 17\nAya : 15\nSami : 12']] }),
  ],
  fiche: F([`Comparer T[i] et T[i + 1] et échanger si le bon ordre n'est pas respecté`, `Après chaque passage, le plus grand élément est à sa place`, `Arrêt quand un passage ne fait aucun échange (echange = Faux)`, `Pour i de 0 à n − 2 (car on lit T[i + 1])`, `Échange avec une variable auxiliaire : aux ← T[i] ; T[i] ← T[i + 1] ; T[i + 1] ← aux`, `Décroissant : remplacer > par <`, `Complexité : de l'ordre de n² comparaisons (meilleur cas : n − 1)`], `aux ← T[i] ; T[i] ← T[i+1] ; T[i+1] ← aux`, [`Boucler jusqu'à n − 1`, `Oublier aux`, `Oublier echange ← Faux à chaque passage`, `Trier des tableaux parallèles sans échanger les deux`]),
});

Z('info-tri-selection', {
  title: 'Le tri par sélection', min: 40,
  blocks: [
    B(`Le principe`,
      hP(`À chaque tour, on <b>cherche le plus petit élément</b> de la partie non triée, et on le met à sa place définitive (en première position de cette partie) en l'échangeant avec l'élément qui s'y trouve.`,
        `Après le tour 0, la case T[0] contient le plus petit élément de tout le tableau. Après le tour 1, T[1] contient le deuxième plus petit, etc. La partie triée <b>grandit</b> à gauche, la partie non triée <b>rétrécit</b> à droite.`),
      'idea', 'كيما تختار أصغر تلميذ في القسم وتحطو في أول صف، بعد الثاني في الصف الثاني، وهكا حتى يتّرتبو الكل.'),
    B(`L'algorithme`,
      hP(`On mémorise la <b>position</b> du minimum (<code>pmin</code>), pas sa valeur : cela permet ensuite d'échanger les deux cases.`) +
      hD(`Procédure tri_selection (@T : Tab ; n : Entier)
TDO : i, j, pmin, aux : Entier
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
            T[pmin] = aux`) +
      hP(`La boucle extérieure va de 0 à n − 2 : quand il ne reste qu'un élément, il est forcément à sa place.`),
      'warn', 'انتبه: pmin يحفظ الposition موش القيمة. القيمة تلقاها بـ T[pmin]. والتبديل يتعمل مرة وحدة في آخر كل دورة، موش وسط البحث.'),
    B(`Exemple pas à pas`,
      hP(`Tri de [64, 25, 12, 22, 11] :`) +
      hTR(['Tour i', 'Zone non triée', 'Minimum (position)', 'Tableau après échange'], [['0', '64 25 12 22 11', '11 (4)', '11 25 12 22 64'], ['1', '25 12 22 64', '12 (2)', '11 12 25 22 64'], ['2', '25 22 64', '22 (3)', '11 12 22 25 64'], ['3', '25 64', '25 (3)', '11 12 22 25 64 (pas d\'échange)']]) +
      hP(`On a fait 4 tours (n − 1) et seulement <b>3 échanges</b>.`),
      'trick', 'ميزة tri par sélection: عدد التبديلات قليل (n-1 على الأكثر) بالمقارنة مع tri à bulles.'),
    B(`Complexité et comparaison avec le tri à bulles`,
      hT(['', 'Tri à bulles', 'Tri par sélection'], [
        ['Comparaisons', 'jusqu\'à n(n−1)/2 (n−1 si déjà trié)', 'toujours n(n−1)/2'],
        ['Échanges', 'jusqu\'à n(n−1)/2', '<b>au plus n − 1</b>'],
        ['Arrêt anticipé possible', 'Oui (echange)', 'Non'],
      ]) +
      hP(`Les deux sont de l'ordre de n² pour les comparaisons. Le tri par sélection est intéressant quand un <b>échange coûte cher</b>.`),
      'idea', 'الجوج تقريبا نفس السرعة، أما sélection تبدّل أقل. وbulles تقدر توقف بكري كان التابلو تقريبا مرتب.'),
    B(`Variantes : ordre décroissant et k premiers éléments`,
      hUL(`<b>Décroissant</b> : on cherche le <b>maximum</b> à chaque tour (comparaison <code>T[j] &gt; T[pmax]</code>).`, `<b>Les k plus petits éléments</b> : on arrête la boucle extérieure après k tours, inutile de trier tout le tableau.`) +
      hD(`Pour i de 0 à k - 1 faire
   pmin ← i
   Pour j de i + 1 à n - 1 faire
      Si (T[j] < T[pmin]) alors
         pmin ← j
      Fin Si
   Fin Pour
   échanger T[i] et T[pmin]
Fin Pour`, `for i in range(k):
    pmin = i
    for j in range(i + 1, n):
        if T[j] < T[pmin]:
            pmin = j
    T[i], T[pmin] = T[pmin], T[i]`),
      'trick', 'كان تحب غير الـ 3 الأصغر: ما تكمّلش الtri كامل. كمّل غير 3 دورات من الboucle الخارجية.'),
    B(`Erreurs fréquentes`,
      hUL(`Mémoriser la <b>valeur</b> du minimum au lieu de sa position : on ne sait plus quelle case échanger.`, `Faire l'échange <b>dans</b> la boucle intérieure au lieu d'après elle.`, `Commencer la boucle intérieure à <code>i</code> au lieu de <code>i + 1</code> (ça marche mais compare T[i] avec lui-même).`, `Oublier d'initialiser <code>pmin ← i</code> à chaque tour.`),
      'warn', 'pmin ← i لازم يتعاود في كل دورة من الboucle الخارجية. كان نسيتو، يبقى يتذكّر الدورة اللي فاتت.'),
  ],
  ex: [
    hX('Débutant', hP(`Lis n puis n entiers. Trie-les par ordre <b>croissant</b> avec le tri par sélection et affiche-les.`),
`Algorithme TriSelection
TDO : T : Tab ; n, i, j, pmin, aux : Entier
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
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
   Pour i de 0 à n - 1 faire
      Écrire(T[i], " ")
   Fin Pour
Fin`,
`n = int(input())
T = []
for i in range(n):
    T.append(int(input()))
for i in range(n - 1):
    pmin = i
    for j in range(i + 1, n):
        if T[j] < T[pmin]:
            pmin = j
    if pmin != i:
        aux = T[i]
        T[i] = T[pmin]
        T[pmin] = aux
for i in range(n):
    print(T[i], end=" ")
print()`,
      { io: [['5\n64\n25\n12\n22\n11\n', '11 12 22 25 64'], ['2\n9\n3\n', '3 9'], ['1\n4\n', '4']] }),
    hX('Débutant', hP(`Trie le tableau par ordre <b>décroissant</b> avec le tri par sélection (cherche le maximum à chaque tour).`),
`Algorithme TriSelectionDecroissant
TDO : T : Tab ; n, i, j, pmax, aux : Entier
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
   Pour i de 0 à n - 2 faire
      pmax ← i
      Pour j de i + 1 à n - 1 faire
         Si (T[j] > T[pmax]) alors        // on cherche le plus GRAND
            pmax ← j
         Fin Si
      Fin Pour
      Si (pmax ≠ i) alors
         aux ← T[i]
         T[i] ← T[pmax]
         T[pmax] ← aux
      Fin Si
   Fin Pour
   Pour i de 0 à n - 1 faire
      Écrire(T[i], " ")
   Fin Pour
Fin`,
`n = int(input())
T = []
for i in range(n):
    T.append(int(input()))
for i in range(n - 1):
    pmax = i
    for j in range(i + 1, n):
        if T[j] > T[pmax]:               # on cherche le plus GRAND
            pmax = j
    if pmax != i:
        aux = T[i]
        T[i] = T[pmax]
        T[pmax] = aux
for i in range(n):
    print(T[i], end=" ")
print()`,
      { io: [['5\n64\n25\n12\n22\n11\n', '64 25 22 12 11'], ['3\n1\n2\n3\n', '3 2 1']] }),
    hX('Maîtrise', hP(`Lis n entiers puis un entier k (1 ≤ k ≤ n). Affiche les <b>k plus petits</b> éléments par ordre croissant, en arrêtant le tri par sélection après k tours.`),
`Algorithme KPlusPetits
TDO : T : Tab ; n, k, i, j, pmin, aux : Entier
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
   Lire(k)
   Pour i de 0 à k - 1 faire            // seulement k tours
      pmin ← i
      Pour j de i + 1 à n - 1 faire
         Si (T[j] < T[pmin]) alors
            pmin ← j
         Fin Si
      Fin Pour
      aux ← T[i]
      T[i] ← T[pmin]
      T[pmin] ← aux
   Fin Pour
   Pour i de 0 à k - 1 faire
      Écrire(T[i], " ")
   Fin Pour
Fin`,
`n = int(input())
T = []
for i in range(n):
    T.append(int(input()))
k = int(input())
for i in range(k):                      # seulement k tours
    pmin = i
    for j in range(i + 1, n):
        if T[j] < T[pmin]:
            pmin = j
    aux = T[i]
    T[i] = T[pmin]
    T[pmin] = aux
for i in range(k):
    print(T[i], end=" ")
print()`,
      { io: [['6\n9\n4\n7\n1\n8\n2\n3\n', '1 2 4'], ['3\n5\n3\n4\n1\n', '3']] }),
    hX('Maîtrise', hP(`Lis n entiers, trie-les par sélection, puis affiche la <b>médiane</b> : l'élément du milieu si n est impair, la moyenne des deux éléments du milieu si n est pair.`),
`Algorithme Mediane
TDO : T : Tab ; n, i, j, pmin, aux : Entier ; med : Réel
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
   Pour i de 0 à n - 2 faire
      pmin ← i
      Pour j de i + 1 à n - 1 faire
         Si (T[j] < T[pmin]) alors
            pmin ← j
         Fin Si
      Fin Pour
      aux ← T[i]
      T[i] ← T[pmin]
      T[pmin] ← aux
   Fin Pour
   Si (n mod 2 = 1) alors
      med ← T[n div 2]
   Sinon
      med ← (T[n div 2 - 1] + T[n div 2]) / 2
   Fin Si
   Écrire("Médiane : ", med)
Fin`,
`n = int(input())
T = []
for i in range(n):
    T.append(int(input()))
for i in range(n - 1):
    pmin = i
    for j in range(i + 1, n):
        if T[j] < T[pmin]:
            pmin = j
    aux = T[i]
    T[i] = T[pmin]
    T[pmin] = aux
if n % 2 == 1:
    med = T[n // 2]
else:
    med = (T[n // 2 - 1] + T[n // 2]) / 2
print("Médiane :", med)`,
      { io: [['4\n7\n1\n5\n3\n', 'Médiane : 4.0'], ['3\n9\n2\n6\n', 'Médiane : 6'], ['1\n8\n', 'Médiane : 8']] }),
  ],
  fiche: F([`À chaque tour i : chercher la position pmin du plus petit de T[i..n−1]`, `Puis échanger T[i] et T[pmin]`, `Boucle extérieure de 0 à n − 2, intérieure de i + 1 à n − 1`, `Au plus n − 1 échanges, toujours n(n − 1)/2 comparaisons`, `Décroissant : chercher le maximum`, `k plus petits : s'arrêter après k tours`], `pmin ← i ; Pour j de i+1 à n−1 : si T[j] < T[pmin] alors pmin ← j`, [`Mémoriser la valeur au lieu de la position`, `Échanger dans la boucle intérieure`, `Oublier pmin ← i à chaque tour`, `Boucle extérieure jusqu'à n − 1`]),
});

Z('info-tri-insertion', {
  title: 'Le tri par insertion', min: 40,
  blocks: [
    B(`Le principe : trier des cartes`,
      hP(`Quand tu ranges les cartes d'un jeu dans ta main, tu prends une carte et tu l'<b>insères</b> à sa bonne place parmi celles que tu as déjà rangées. Le tri par insertion fait exactement cela.`,
        `Au départ, la partie gauche du tableau (la seule case T[0]) est déjà triée. À chaque tour, on prend l'élément suivant, appelé <b>x</b>, on <b>décale vers la droite</b> tous les éléments plus grands que lui, et on place x dans le trou ainsi créé.`),
      'idea', 'كيما ترتب الكارطة في يدك: تاخذ كارطة جديدة وتحطها في بلاصتها بين اللي رتبتهم من قبل.'),
    B(`L'algorithme`,
      hD(`Procédure tri_insertion (@T : Tab ; n : Entier)
TDO : i, j, x : Entier
Début
   Pour i de 1 à n - 1 faire
      x ← T[i]
      j ← i - 1
      Tant que (j >= 0) et (T[j] > x) faire
         T[j + 1] ← T[j]          // on décale vers la droite
         j ← j - 1
      Fin Tant que
      T[j + 1] ← x                // on place x dans le trou
   Fin Pour
Fin`, `def tri_insertion(T, n):
    for i in range(1, n):
        x = T[i]
        j = i - 1
        while j >= 0 and T[j] > x:
            T[j + 1] = T[j]         # on décale vers la droite
            j = j - 1
        T[j + 1] = x                # on place x dans le trou`) +
      hP(`La boucle extérieure commence à <b>1</b> car T[0] seul est déjà trié. Dans la condition du Tant que, <code>j &gt;= 0</code> est testé <b>avant</b> <code>T[j] &gt; x</code> pour ne jamais lire T[-1].`),
      'warn', 'الترتيب في الشرط: (j >= 0) أول، وبعد T[j] > x. كان قلبتهم تقرا T[-1] وفي Python تعطيك القيمة الأخيرة وتخرّب النتيجة.'),
    B(`Exemple pas à pas`,
      hP(`Tri de [5, 2, 4, 6, 1, 3]. La partie triée est soulignée par la colonne « Partie triée ».`) +
      hTR(['i', 'x', 'Décalages', 'Tableau obtenu', 'Partie triée'], [['1', '2', '5 → droite', '2 5 4 6 1 3', '2 5'], ['2', '4', '5 → droite', '2 4 5 6 1 3', '2 4 5'], ['3', '6', 'aucun', '2 4 5 6 1 3', '2 4 5 6'], ['4', '1', '6, 5, 4, 2 → droite', '1 2 4 5 6 3', '1 2 4 5 6'], ['5', '3', '6, 5, 4 → droite', '1 2 3 4 5 6', 'tout']]),
      'trick', 'ما نبدّلوش جوج جوج، نزحزحو الكبار لليمين وفي الآخر نحطو x مرة وحدة في الفراغ.'),
    B(`Complexité et comparaison`,
      hT(['', 'Meilleur cas (trié)', 'Pire cas (à l\'envers)'], [
        ['Comparaisons', 'n − 1', 'environ n²/2'],
        ['Décalages', '0', 'environ n²/2'],
      ]) +
      hP(`Le tri par insertion est <b>très rapide sur un tableau presque trié</b> : chaque élément n'est décalé que de quelques cases. C'est pourquoi il est souvent utilisé pour terminer un tri plus complexe.`),
      'idea', 'tri par insertion ممتاز كان التابلو تقريبا مرتب: كل عنصر يتحرّك قليل. أما كان مقلوب فهو بطيء مثل الباقي.'),
    B(`Insérer dans un tableau déjà trié`,
      hP(`L'étape centrale du tri est utile seule : insérer une valeur dans un tableau trié (par exemple un nouvel élève dans un classement) en gardant le tableau trié.`) +
      hD(`// T est trié sur n cases, on insère x
j ← n - 1
Tant que (j >= 0) et (T[j] > x) faire
   T[j + 1] ← T[j]
   j ← j - 1
Fin Tant que
T[j + 1] ← x
n ← n + 1`, `# T est trié (liste), on insère x
T.append(x)               # on agrandit la liste
j = len(T) - 2
while j >= 0 and T[j] > x:
    T[j + 1] = T[j]
    j = j - 1
T[j + 1] = x`),
      'trick', 'الإدراج في تابلو مرتب: زيد كاسة في الآخر، زحزح الكبار، وحط x في بلاصتو.'),
    B(`Erreurs fréquentes`,
      hUL(`Commencer la boucle à <code>i = 0</code> (ça marche mais fait un tour inutile) ou oublier de <b>sauvegarder</b> <code>x ← T[i]</code> avant les décalages : la valeur est écrasée.`, `Inverser les deux parties de la condition (<code>T[j] &gt; x</code> avant <code>j &gt;= 0</code>).`, `Écrire <code>T[j] ← x</code> à la fin au lieu de <code>T[j + 1] ← x</code> : après la boucle, j est une case <b>avant</b> la bonne place.`, `Oublier <code>j ← j - 1</code> dans le Tant que : boucle infinie.`),
      'warn', 'بعد الboucle، j تكون قدّام البلاصة بكاسة. هذا علاش نكتبو T[j+1] ← x.'),
  ],
  ex: [
    hX('Débutant', hP(`Lis n puis n entiers. Trie-les par ordre croissant avec le tri par insertion, puis affiche-les.`),
`Algorithme TriInsertion
TDO : T : Tab ; n, i, j, x : Entier
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
   Pour i de 1 à n - 1 faire
      x ← T[i]
      j ← i - 1
      Tant que (j >= 0) et (T[j] > x) faire
         T[j + 1] ← T[j]
         j ← j - 1
      Fin Tant que
      T[j + 1] ← x
   Fin Pour
   Pour i de 0 à n - 1 faire
      Écrire(T[i], " ")
   Fin Pour
Fin`,
`n = int(input())
T = []
for i in range(n):
    T.append(int(input()))
for i in range(1, n):
    x = T[i]
    j = i - 1
    while j >= 0 and T[j] > x:
        T[j + 1] = T[j]
        j = j - 1
    T[j + 1] = x
for i in range(n):
    print(T[i], end=" ")
print()`,
      { io: [['6\n5\n2\n4\n6\n1\n3\n', '1 2 3 4 5 6'], ['1\n7\n', '7'], ['4\n3\n3\n1\n3\n', '1 3 3 3']] }),
    hX('Débutant', hP(`Un tableau T de n entiers est déjà trié par ordre croissant. Lis ensuite un entier x et affiche le tableau après avoir <b>inséré</b> x à sa bonne place.`),
`Algorithme Insertion
TDO : T : Tab ; n, i, j, x : Entier
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
   Lire(x)
   j ← n - 1
   Tant que (j >= 0) et (T[j] > x) faire
      T[j + 1] ← T[j]               // on décale vers la droite
      j ← j - 1
   Fin Tant que
   T[j + 1] ← x
   n ← n + 1
   Pour i de 0 à n - 1 faire
      Écrire(T[i], " ")
   Fin Pour
Fin`,
`n = int(input())
T = []
for i in range(n):
    T.append(int(input()))
x = int(input())
T.append(x)                         # on agrandit la liste
j = n - 1
while j >= 0 and T[j] > x:
    T[j + 1] = T[j]                 # on décale vers la droite
    j = j - 1
T[j + 1] = x
n = n + 1
for i in range(n):
    print(T[i], end=" ")
print()`,
      { io: [['4\n2\n5\n8\n11\n6\n', '2 5 6 8 11'], ['3\n2\n5\n8\n1\n', '1 2 5 8'], ['3\n2\n5\n8\n20\n', '2 5 8 20'], ['0\n4\n', '4']] }),
    hX('Maîtrise', hP(`Trie un tableau par insertion et affiche le <b>nombre de décalages</b> effectués. Vérifie avec [5, 2, 4, 6, 1, 3] : on attend 9 décalages.`),
`Algorithme Decalages
TDO : T : Tab ; n, i, j, x, nb : Entier
Début
   Lire(n)
   Pour i de 0 à n - 1 faire
      Lire(T[i])
   Fin Pour
   nb ← 0
   Pour i de 1 à n - 1 faire
      x ← T[i]
      j ← i - 1
      Tant que (j >= 0) et (T[j] > x) faire
         T[j + 1] ← T[j]
         nb ← nb + 1                  // un décalage de plus
         j ← j - 1
      Fin Tant que
      T[j + 1] ← x
   Fin Pour
   Écrire("Décalages : ", nb)
Fin`,
`n = int(input())
T = []
for i in range(n):
    T.append(int(input()))
nb = 0
for i in range(1, n):
    x = T[i]
    j = i - 1
    while j >= 0 and T[j] > x:
        T[j + 1] = T[j]
        nb = nb + 1                   # un décalage de plus
        j = j - 1
    T[j + 1] = x
print("Décalages :", nb)`,
      { io: [['6\n5\n2\n4\n6\n1\n3\n', 'Décalages : 9'], ['4\n1\n2\n3\n4\n', 'Décalages : 0'], ['4\n4\n3\n2\n1\n', 'Décalages : 6']] }),
    hX('Maîtrise', hP(`Écris la fonction <code>fusion(A, na, B, nb)</code> qui reçoit deux tableaux <b>déjà triés</b> et retourne un tableau trié contenant tous leurs éléments, <b>sans retrier</b> : on avance dans A et B avec deux indices.`),
`Fonction fusion (A : Tab ; na : Entier ; B : Tab ; nb : Entier) : Tab
TDO : C : Tab ; i, j, k : Entier
Début
   i ← 0
   j ← 0
   k ← 0
   Tant que (i < na) et (j < nb) faire
      Si (A[i] <= B[j]) alors
         C[k] ← A[i]
         i ← i + 1
      Sinon
         C[k] ← B[j]
         j ← j + 1
      Fin Si
      k ← k + 1
   Fin Tant que
   Tant que (i < na) faire          // il reste des éléments dans A
      C[k] ← A[i]
      i ← i + 1
      k ← k + 1
   Fin Tant que
   Tant que (j < nb) faire          // il reste des éléments dans B
      C[k] ← B[j]
      j ← j + 1
      k ← k + 1
   Fin Tant que
   Retourner C
Fin`,
`def fusion(A, na, B, nb):
    C = []
    i = 0
    j = 0
    while i < na and j < nb:
        if A[i] <= B[j]:
            C.append(A[i])
            i = i + 1
        else:
            C.append(B[j])
            j = j + 1
    while i < na:                  # il reste des éléments dans A
        C.append(A[i])
        i = i + 1
    while j < nb:                  # il reste des éléments dans B
        C.append(B[j])
        j = j + 1
    return C`,
      { test: `assert fusion([1, 4, 9], 3, [2, 3, 10, 12], 4) == [1, 2, 3, 4, 9, 10, 12]
assert fusion([], 0, [5, 6], 2) == [5, 6]
assert fusion([1, 1], 2, [1], 1) == [1, 1, 1]
assert fusion([7], 1, [], 0) == [7]
print("ok")` }),
  ],
  fiche: F([`Partie gauche triée qui grandit ; on prend x = T[i] et on l'insère à sa place`, `Décaler vers la droite les éléments plus grands que x`, `Boucle extérieure : i de 1 à n − 1`, `Condition : (j >= 0) et (T[j] > x), dans cet ordre`, `Après la boucle : T[j + 1] ← x`, `Très rapide sur un tableau presque trié`, `Pire cas : de l'ordre de n² décalages`], `x ← T[i] ; tant que T[j] > x : T[j+1] ← T[j] ; T[j+1] ← x`, [`Oublier de sauvegarder x`, `Écrire T[j] ← x au lieu de T[j + 1]`, `Condition mal ordonnée`, `Oublier j ← j − 1`]),
});

Z('info-bases', {
  title: 'Binaire, octal et hexadécimal', min: 40,
  blocks: [
    B(`Pourquoi plusieurs bases ?`,
      hP(`Nous comptons en <b>base 10</b> (dix chiffres, de 0 à 9) parce que nous avons dix doigts. Un ordinateur n'a que deux états électriques (courant ou pas) : il compte en <b>base 2</b> avec deux chiffres, 0 et 1 (les <b>bits</b>). Les programmeurs utilisent aussi la <b>base 16</b> (hexadécimal) et la <b>base 8</b> (octal) parce qu'elles sont des écritures plus courtes du binaire.`) +
      hT(['Base', 'Nom', 'Chiffres utilisés'], [['2', 'binaire', '0, 1'], ['8', 'octal', '0 à 7'], ['10', 'décimal', '0 à 9'], ['16', 'hexadécimal', '0 à 9 puis A=10, B=11, C=12, D=13, E=14, F=15']]) +
      hP(`Dans une base b, un nombre est une suite de chiffres, et chaque position a un <b>poids</b> qui est une puissance de b : en décimal 1, 10, 100, 1000… ; en binaire 1, 2, 4, 8, 16, 32…`),
      'idea', 'القاعدة هي عدد الرموز اللي نستعملوهم. في binaire عندنا رمزين برك: 0 و1. والكمبيوتر يفهم برك هذا.'),
    B(`Du binaire au décimal`,
      hP(`On multiplie chaque bit par son <b>poids</b> (puissance de 2) et on additionne. Exemple : 1101₂.`) +
      hTR(['Bit', '1', '1', '0', '1'], [['Poids', '8', '4', '2', '1'], ['Produit', '8', '4', '0', '1']]) +
      hP(`1101₂ = 8 + 4 + 0 + 1 = <b>13</b>. On peut aussi appliquer la <b>méthode de Horner</b>, qui lit les bits de gauche à droite : on part de 0, et pour chaque bit on fait <code>s ← s × 2 + bit</code>.`) +
      hD(`Fonction bin_dec (ch : Chaîne) : Entier
TDO : i, s : Entier
Début
   s ← 0
   Pour i de 0 à long(ch) - 1 faire
      s ← s * 2 + valeur(ch[i])
   Fin Pour
   Retourner s
Fin`, `def bin_dec(ch):
    s = 0
    for i in range(len(ch)):
        s = s * 2 + int(ch[i])
    return s

print(bin_dec("1101"))      # 13`) +
      hTR(['Bit lu', '1', '1', '0', '1'], [['s', '1', '3', '6', '13']]),
      'trick', 'Horner: نقرا من اليسار، وفي كل بيت: s ← s × 2 + البيت. أسرع من حساب القوى.'),
    B(`Du décimal au binaire`,
      hP(`On divise le nombre par 2 de façon répétée, en notant le <b>reste</b> à chaque fois, jusqu'à obtenir un quotient nul. Le résultat se lit en prenant les restes <b>de bas en haut</b>. Exemple pour 25 :`) +
      hTR(['Division', 'Quotient', 'Reste'], [['25 ÷ 2', '12', '1'], ['12 ÷ 2', '6', '0'], ['6 ÷ 2', '3', '0'], ['3 ÷ 2', '1', '1'], ['1 ÷ 2', '0', '1']]) +
      hP(`En lisant les restes de bas en haut : 25 = <b>11001</b>₂. Vérification : 16 + 8 + 0 + 0 + 1 = 25.`) +
      hD(`Fonction dec_bin (n : Entier) : Chaîne
TDO : ch : Chaîne
Début
   Si (n = 0) alors
      Retourner "0"
   Fin Si
   ch ← ""
   Tant que (n ≠ 0) faire
      ch ← convch(n mod 2) + ch
      n ← n div 2
   Fin Tant que
   Retourner ch
Fin`, `def dec_bin(n):
    if n == 0:
        return "0"
    ch = ""
    while n != 0:
        ch = str(n % 2) + ch      # le nouveau reste se place à gauche
        n = n // 2
    return ch`),
      'warn', 'الباقي نكتبوه من الآخر للأول. في الكود، نلصقو الباقي الجديد في اليسار (ch = str(r) + ch)، هكا ينجم يتقرا مباشرة.'),
    B(`Octal et hexadécimal`,
      hP(`Pour convertir un décimal en base 8 ou 16, on utilise la même méthode : divisions successives par <b>8</b> ou par <b>16</b>. Pour les restes de 10 à 15 en hexadécimal, on écrit A à F.`) +
      hTR(['Division', 'Quotient', 'Reste', 'Chiffre'], [['215 ÷ 16', '13', '7', '7'], ['13 ÷ 16', '0', '13', 'D']]) +
      hP(`215 = <b>D7</b>₁₆ (13 × 16 + 7). Une fonction générale pour toute base b ≤ 16 utilise une chaîne contenant les chiffres :`) +
      hD(`Fonction dec_base (n, b : Entier) : Chaîne
TDO : ch, chiffres : Chaîne
Début
   chiffres ← "0123456789ABCDEF"
   Si (n = 0) alors
      Retourner "0"
   Fin Si
   ch ← ""
   Tant que (n ≠ 0) faire
      ch ← chiffres[n mod b] + ch
      n ← n div b
   Fin Tant que
   Retourner ch
Fin`, `def dec_base(n, b):
    chiffres = "0123456789ABCDEF"
    if n == 0:
        return "0"
    ch = ""
    while n != 0:
        ch = chiffres[n % b] + ch
        n = n // b
    return ch

print(dec_base(215, 16))   # D7
print(dec_base(215, 8))    # 327`),
      'trick', 'الحيلة: chiffres[reste] يعطيك الحرف المناسب. 10 يولي A، 13 يولي D، 15 يولي F.'),
    B(`Passer du binaire à l'hexadécimal et à l'octal`,
      hP(`Comme 16 = 2⁴ et 8 = 2³, la conversion est <b>directe</b> par regroupement : on découpe le nombre binaire en groupes de <b>4 bits</b> (hexadécimal) ou de <b>3 bits</b> (octal), en partant de la <b>droite</b>, et on convertit chaque groupe.`) +
      hTR(['Binaire', '1101', '0111'], [['Décimal', '13', '7'], ['Hexadécimal', 'D', '7']]) +
      hP(`11010111₂ = <b>D7</b>₁₆. Si le dernier groupe (à gauche) est incomplet, on ajoute des zéros devant : 101101 → 0010 1101 = 2D₁₆.`),
      'idea', 'علاش hexa مفيدة؟ خاطر كل 4 bits = رقم hexa واحد. ملّي تمانية bits (octet) تولي رقمين برك: D7 بدل 11010111.'),
    B(`Les fonctions prédéfinies de Python`,
      hD(`// En algorithmique : on écrit soi-même
// les fonctions de conversion.`, `print(bin(13))          # '0b1101'
print(oct(215))         # '0o327'
print(hex(215))         # '0xd7'
print(int("1101", 2))   # 13
print(int("D7", 16))    # 215`, ['Algorithme', 'Python']) +
      hP(`En Python, <code>int(texte, base)</code> convertit un texte écrit dans la base donnée en entier. Pour le devoir, il faut savoir écrire les algorithmes à la main : les fonctions prédéfinies servent à <b>vérifier</b> son résultat.`),
      'trick', 'استعمل bin() وhex() باش تتأكد من نتيجتك، أما في الإمتحان لازم تكتب الخوارزمية بيدك.'),
    B(`Les nombres réels en base b`,
      hP(`La <b>partie entière</b> se convertit comme un entier. Après la virgule, les chiffres ont pour poids <b>1/b, 1/b², 1/b³…</b> : on additionne chaque chiffre multiplié par son poids. Dans une chaîne, un <b>point</b> remplace la virgule (<code>"2B.8"</code>).`) +
      hT(['Réel', 'Calcul', 'En base 10'], [
        ['(101,11)₂', '1×4 + 0×2 + 1×1 + 1×½ + 1×¼', hEx('4 + 1 + 1 / 2 + 1 / 4', '5.75')],
        ['(2B,8)₁₆', '2×16 + 11 + 8×1/16', hEx('2 * 16 + 11 + 8 / 16', '43.5')],
      ]) +
      hDF(`Fonction valeur_chiffre (c : Caractère) : Entier
Début
   Si "0" ≤ c ≤ "9" alors
      Retourner Ord(c) - 48
   Sinon
      Retourner Ord(c) - 55
   Fin Si
Fin

Fonction reel_b_10 (ch : Chaîne ; b : Entier) : Réel
TDO : p, i, ent : Entier ; frac, poids : Réel
Début
   p ← pos(".", ch)
   Si p = -1 alors
      p ← long(ch)
   Fin Si
   ent ← 0
   Pour i de 0 à p - 1 faire
      ent ← ent * b + valeur_chiffre(ch[i])
   Fin Pour
   frac ← 0
   poids ← 1 / b
   Pour i de p + 1 à long(ch) - 1 faire
      frac ← frac + valeur_chiffre(ch[i]) * poids
      poids ← poids / b
   Fin Pour
   Retourner ent + frac
Fin`, `def valeur_chiffre(c):
    if "0" <= c <= "9":
        return ord(c) - 48
    else:
        return ord(c) - 55

def reel_b_10(ch, b):
    p = ch.find(".")
    if p == -1:
        p = len(ch)
    ent = 0
    for i in range(p):
        ent = ent * b + valeur_chiffre(ch[i])
    frac = 0
    poids = 1 / b
    for i in range(p + 1, len(ch)):
        frac = frac + valeur_chiffre(ch[i]) * poids
        poids = poids / b
    return ent + frac`) +
      hP(`Contrôle : ` + hEx('reel_b_10("101.11", 2)', '5.75', 'def valeur_chiffre(c):\n    if "0" <= c <= "9":\n        return ord(c) - 48\n    else:\n        return ord(c) - 55\n\ndef reel_b_10(ch, b):\n    p = ch.find(".")\n    if p == -1:\n        p = len(ch)\n    ent = 0\n    for i in range(p):\n        ent = ent * b + valeur_chiffre(ch[i])\n    frac = 0\n    poids = 1 / b\n    for i in range(p + 1, len(ch)):\n        frac = frac + valeur_chiffre(ch[i]) * poids\n        poids = poids / b\n    return ent + frac') + ' et ' + hEx('reel_b_10("2B.8", 16)', '43.5', 'def valeur_chiffre(c):\n    if "0" <= c <= "9":\n        return ord(c) - 48\n    else:\n        return ord(c) - 55\n\ndef reel_b_10(ch, b):\n    p = ch.find(".")\n    if p == -1:\n        p = len(ch)\n    ent = 0\n    for i in range(p):\n        ent = ent * b + valeur_chiffre(ch[i])\n    frac = 0\n    poids = 1 / b\n    for i in range(p + 1, len(ch)):\n        frac = frac + valeur_chiffre(ch[i]) * poids\n        poids = poids / b\n    return ent + frac') + `. Le premier chiffre après la virgule a le poids <b>1/b</b> (pas 1/10).`),
      'trick', 'بعد الفاصلة: الرقم الأول وزنو 1/b، التاني 1/b²، وهكا. وOrd(c)-48 للأرقام، Ord(c)-55 للحروف A..F.'),
    B(`Erreurs fréquentes`,
      hUL(`Lire les restes dans le <b>mauvais sens</b> (de haut en bas).`, `Oublier que A à F valent 10 à 15, ou écrire 10 au lieu de A.`, `Regrouper les bits depuis la <b>gauche</b> : il faut commencer par la droite, et compléter à gauche avec des zéros.`, `Oublier le cas <b>n = 0</b> : la boucle ne s'exécute pas et la chaîne reste vide.`, `Écrire <code>ch ← ch + convch(n mod 2)</code> : les chiffres seraient dans l'ordre inverse.`),
      'warn', 'الحرف الجديد يتلصق في اليسار: ch ← حرف + ch. كان تلصقو في اليمين تلقى الرقم مقلوب.'),
  ],
  ex: [
    hX('Débutant', hP(`Écris la fonction <code>dec_bin(n)</code> qui retourne l'écriture binaire (chaîne) d'un entier n ≥ 0. Convertis 156.`),
`Fonction dec_bin (n : Entier) : Chaîne
TDO : ch : Chaîne
Début
   Si (n = 0) alors
      Retourner "0"
   Fin Si
   ch ← ""
   Tant que (n ≠ 0) faire
      ch ← convch(n mod 2) + ch      // le nouveau reste se place à gauche
      n ← n div 2
   Fin Tant que
   Retourner ch
Fin

// 156 : restes 0,0,1,1,1,0,0,1 (de bas en haut : 10011100)`,
`def dec_bin(n):
    if n == 0:
        return "0"
    ch = ""
    while n != 0:
        ch = str(n % 2) + ch          # le nouveau reste se place à gauche
        n = n // 2
    return ch

print(dec_bin(156))                    # 10011100`,
      { test: `assert dec_bin(156) == "10011100"
assert dec_bin(0) == "0"
assert dec_bin(1) == "1"
assert dec_bin(25) == "11001"
for n in range(300):
    assert dec_bin(n) == bin(n)[2:]
print("ok")` }),
    hX('Débutant', hP(`Écris la fonction <code>bin_dec(ch)</code> qui convertit une chaîne binaire en entier, avec la méthode de Horner. Que vaut "10110" ?`),
`Fonction bin_dec (ch : Chaîne) : Entier
TDO : i, s : Entier
Début
   s ← 0
   Pour i de 0 à long(ch) - 1 faire
      s ← s * 2 + valeur(ch[i])
   Fin Pour
   Retourner s
Fin

// "10110" : s = 1, 2, 5, 11, 22  donc 22`,
`def bin_dec(ch):
    s = 0
    for i in range(len(ch)):
        s = s * 2 + int(ch[i])
    return s

print(bin_dec("10110"))              # 22`,
      { test: `assert bin_dec("10110") == 22
assert bin_dec("0") == 0
assert bin_dec("1101") == 13
assert bin_dec("11111111") == 255
print("ok")` }),
    hX('Maîtrise', hP(`Écris la fonction <code>dec_base(n, b)</code> qui convertit un entier n en base b (2 ≤ b ≤ 16) et retourne une chaîne. Les chiffres au-delà de 9 s'écrivent A à F.`),
`Fonction dec_base (n, b : Entier) : Chaîne
TDO : ch, chiffres : Chaîne
Début
   chiffres ← "0123456789ABCDEF"
   Si (n = 0) alors
      Retourner "0"
   Fin Si
   ch ← ""
   Tant que (n ≠ 0) faire
      ch ← chiffres[n mod b] + ch
      n ← n div b
   Fin Tant que
   Retourner ch
Fin`,
`def dec_base(n, b):
    chiffres = "0123456789ABCDEF"
    if n == 0:
        return "0"
    ch = ""
    while n != 0:
        ch = chiffres[n % b] + ch
        n = n // b
    return ch`,
      { test: `assert dec_base(255, 16) == "FF"
assert dec_base(255, 8) == "377"
assert dec_base(10, 2) == "1010"
assert dec_base(215, 16) == "D7"
assert dec_base(0, 16) == "0"
for n in range(500):
    assert int(dec_base(n, 16), 16) == n
    assert int(dec_base(n, 7), 7) == n
print("ok")` }),
    hX('Maîtrise', hP(`Écris la fonction <code>bin_hex(ch)</code> qui convertit une chaîne binaire en hexadécimal par regroupement de 4 bits (en complétant par des zéros à gauche si nécessaire).`),
`Fonction bin_hex (ch : Chaîne) : Chaîne
TDO : chiffres, res, groupe : Chaîne ; i, v, k : Entier
Début
   chiffres ← "0123456789ABCDEF"
   Tant que (long(ch) mod 4 ≠ 0) faire
      ch ← "0" + ch                       // compléter à gauche
   Fin Tant que
   res ← ""
   i ← 0
   Tant que (i < long(ch)) faire          // un groupe de 4 bits à chaque tour
      groupe ← sous_chaîne(ch, i, i + 4)
      v ← 0
      Pour k de 0 à 3 faire
         v ← v * 2 + valeur(groupe[k])
      Fin Pour
      res ← res + chiffres[v]
      i ← i + 4
   Fin Tant que
   Retourner res
Fin`,
`def bin_hex(ch):
    chiffres = "0123456789ABCDEF"
    while len(ch) % 4 != 0:
        ch = "0" + ch                      # compléter à gauche
    res = ""
    for i in range(0, len(ch), 4):         # un groupe de 4 bits
        groupe = ch[i:i + 4]
        v = 0
        for k in range(4):
            v = v * 2 + int(groupe[k])
        res = res + chiffres[v]
    return res`,
      { test: `assert bin_hex("11010111") == "D7"
assert bin_hex("101101") == "2D"
assert bin_hex("1") == "1"
assert bin_hex("0000") == "0"
for n in range(1, 400):
    assert bin_hex(bin(n)[2:]).lstrip("0") == hex(n)[2:].upper()
print("ok")` }),
  ],
  fiche: F([`Base b : chiffres de 0 à b − 1, poids = puissances de b`, `Binaire → décimal : s ← s × 2 + bit (Horner)`, `Décimal → base b : divisions successives par b, restes lus de bas en haut`, `Hexadécimal : A = 10, B = 11, C = 12, D = 13, E = 14, F = 15`, `Binaire → hexadécimal : groupes de 4 bits depuis la droite ; octal : groupes de 3`, `Python : bin(), oct(), hex(), int(texte, base)`], `n = (n div b) × b + (n mod b)`, [`Lire les restes de haut en bas`, `Confondre A–F avec 10–15`, `Regrouper les bits depuis la gauche`, `Oublier le cas n = 0`]),
});

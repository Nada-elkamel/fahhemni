// Fiches de révision détaillées (3/4) : enregistrements, suites, approximation, fichiers, Qt.

Y('info-enreg', {
  sections: [
    Fsec('Enregistrement : des champs de types différents',
      hP('Un <b>enregistrement</b> regroupe plusieurs informations de <b>types différents</b> sur une même entité (un élève, un produit). Chaque information est un <b>champ</b>.') +
      hDF(`Eleve = Enregistrement
   nom : Chaîne
   note : Réel
Fin

e : Eleve
e.nom ← "Aya"
e.note ← 15.5`, `e = {"nom": "Aya", "note": 15.5}
e["nom"] = "Aya"
e["note"] = 15.5`, ['Algorithme (dans le TDNT)', 'Python (dictionnaire)']) +
      hP('Accès à un champ : <code>variable.champ</code> en algorithme, <code>variable["champ"]</code> en Python. ' + hEx('e["note"]', '15.5', 'e = {"nom": "Aya", "note": 15.5}') + '.')),
    Fsec('Tableau d\'enregistrements',
      hDF(`TDNT : Tab = tableau de 30 Eleve
TDO : T : Tab
Pour i de 0 à n - 1 faire
   Lire(T[i].nom)
   Lire(T[i].note)
Fin Pour`, `T = []
for i in range(n):
    nom = input()
    note = float(input())
    T.append({"nom": nom, "note": note})`) +
      hT(['Opération', 'Algorithme', 'Python'], [
        ['Champ de la fiche i', hCode('T[i].champ'), hCode('T[i]["champ"]')],
        ['Somme des notes', hCode('s ← s + T[i].note'), hEx('sum(e["note"] for e in T)', '30', 'T = [{"nom": "A", "note": 12}, {"nom": "B", "note": 18}]')],
        ['Meilleure fiche', 'comparer <code>T[i].note</code>, mémoriser l\'indice', hEx('max(T, key=lambda e: e["note"])["nom"]', '"B"', 'T = [{"nom": "A", "note": 12}, {"nom": "B", "note": 18}]')],
        ['Recherche par champ', 'parcours + test sur <code>T[i].nom</code>', hEx('[e["nom"] for e in T if e["note"] >= 15]', '["B"]', 'T = [{"nom": "A", "note": 12}, {"nom": "B", "note": 18}]')],
      ])),
    Fsec('Trier selon un champ',
      hP('On compare un champ mais on échange <b>la fiche entière</b> (sinon les champs se mélangent).') +
      hDF(`Si (T[j].note < T[pmin].note) alors
   pmin ← j
Fin Si
...
aux ← T[i]
T[i] ← T[pmin]
T[pmin] ← aux`, `if T[j]["note"] < T[pmin]["note"]:
    pmin = j
...
aux = T[i]
T[i] = T[pmin]
T[pmin] = aux`) +
      hP('Python (tri direct) : ' + hEx('[e["nom"] for e in sorted(T, key=lambda e: e["note"], reverse=True)]', '["B", "A"]', 'T = [{"nom": "A", "note": 12}, {"nom": "B", "note": 18}]') + '.')),
  ],
  pieges: [
    '<code>T.nom[i]</code> au lieu de <code>T[i].nom</code> : on indice d\'abord le tableau, puis on prend le champ.',
    'Échanger <b>un seul champ</b> en triant : les nom et note ne correspondent plus.',
    'Oublier de définir le type (<code>Eleve = Enregistrement … Fin</code>) dans le TDNT.',
    'Python : <code>e = T[0]</code> ne fait <b>pas de copie</b> : modifier <code>e</code> modifie <code>T[0]</code>.',
    'Comparer deux enregistrements en entier au lieu de comparer un champ.',
    'Mauvais type de champ : lire une note avec <code>input()</code> sans <code>float()</code>.',
    '<code>Lire(e)</code> ou <code>Écrire(e)</code> sur un enregistrement entier : impossible, on lit et on affiche <b>champ par champ</b>.',
  ],
});

Y('info-recur', {
  sections: [
    Fsec('Suites définies par récurrence',
      hP('On donne le <b>premier terme</b> et une <b>relation</b> qui calcule chaque terme à partir du précédent. Une seule variable <code>u</code> suffit : on la met à jour.') +
      hDF(`u ← 3
Pour i de 1 à n faire
   u ← 2 * u + 1
Fin Pour
Écrire(u)`, `u = 3
for i in range(1, n + 1):
    u = 2 * u + 1
print(u)`) + hP('Le terme de rang <b>n</b> demande <b>n tours</b> à partir de u₀.')),
    Fsec('Suites classiques',
      hT(['Suite', 'Relation', 'Formule directe', 'Exemple'], [
        ['Arithmétique (raison r)', hCode('u ← u + r'), 'uₙ = u₀ + n × r', hEx('3 + 5 * 4', '23')],
        ['Géométrique (raison q)', hCode('u ← u * q'), 'uₙ = u₀ × qⁿ', hEx('2 * 3 ** 4', '162')],
        ['Factorielle', hCode('p ← p * i'), 'n! = 1 × 2 × … × n', hEx('math.factorial(5)', '120', 'import math')],
        ['Fibonacci', hCode('c ← a + b'), 'F(n) = F(n−1) + F(n−2)', 'F(10) = 55' + hCk('fib(10)', '55', 'def fib(n):\n    a, b = 0, 1\n    for i in range(n):\n        a, b = b, a + b\n    return a')],
      ])),
    Fsec('Ordre de récurrence',
      hT(['Ordre', 'Exemple', 'Variables'], [['1', 'somme des carrés, factorielle', 'une variable'], ['2', 'Fibonacci', 'deux variables a, b (on calcule c avant de décaler)'], ['k ≥ 3', 'Tribonacci', 'un tableau des k derniers termes']]) + hP('Il faut connaître <b>autant de premiers termes que l\'ordre</b>. Tribonacci : ' + hEx('[tribonacci(n) for n in range(10)]', '[0, 0, 1, 1, 2, 4, 7, 13, 24, 44]', 'def tribonacci(n):\n    t = [0, 0, 1]\n    if n < 3:\n        return t[n]\n    for i in range(3, n + 1):\n        nouveau = t[0] + t[1] + t[2]\n        t[0] = t[1]\n        t[1] = t[2]\n        t[2] = nouveau\n    return t[2]') + '.')),
    Fsec('Deux termes précédents : Fibonacci',
      hDF(`a ← 0 ; b ← 1
Pour i de 2 à n faire
   c ← a + b
   a ← b
   b ← c
Fin Pour
Écrire(b)`, `a, b = 0, 1
for i in range(2, n + 1):
    c = a + b
    a = b
    b = c
print(b)`) + hTR(['i', 'a', 'b', 'c'], [['début', '0', '1', '—'], ['2', '1', '1', '1'], ['3', '1', '2', '2'], ['4', '2', '3', '3'], ['5', '3', '5', '5']]) + hP('L\'<b>ordre</b> des affectations est essentiel : <code>c ← a + b</code>, puis <code>a ← b</code>, puis <code>b ← c</code>.')),
    Fsec('Premier rang qui vérifie une condition',
      hDF(`u ← 1 ; n ← 0
Tant que (u < 1000) faire
   u ← 2 * u
   n ← n + 1
Fin Tant que
Écrire(n)`, `u, n = 1, 0
while u < 1000:
    u = 2 * u
    n = n + 1
print(n)`) + hP('On continue <b>tant que</b> la condition recherchée est <b>fausse</b>. Ici : premier n tel que 2ⁿ ≥ 1000 ; réponse ' + hEx('next(n for n in range(100) if 2 ** n >= 1000)', '10') + '.')),
  ],
  pieges: [
    'Mauvais ordre des affectations (<code>a ← b</code> avant <code>c ← a + b</code>).',
    'Nombre de tours décalé d\'un (<code>Pour i de 1 à n</code> pour un terme qui demande n − 1 tours).',
    'Condition du <code>Tant que</code> écrite à l\'envers (on cherche quand elle devient vraie, on boucle tant qu\'elle est fausse).',
    'Oublier u₀ dans une somme de termes.',
    'Ne pas initialiser <code>u</code> avant la boucle.',
    'Confondre le <b>rang</b> n et la <b>valeur</b> uₙ.',
  ],
});

Y('info-approx', {
  sections: [
    Fsec('Valeur approchée et précision',
      hP('On répète un calcul jusqu\'à ce que la <b>précision</b> <code>eps</code> demandée soit atteinte. Les réels ne se comparent <b>jamais avec =</b> : on teste la distance.') +
      hT(['Test', 'Python', 'Résultat'], [
        ['Égalité exacte (à éviter)', hCode('0.1 + 0.2 == 0.3'), hEx('0.1 + 0.2 == 0.3', 'False')],
        ['Égalité à eps près', hCode('abs(x - y) < eps'), hEx('abs(0.1 + 0.2 - 0.3) < 1e-9', 'True')],
      ])),
    Fsec('Méthode de dichotomie pour résoudre f(x) = 0',
      hP('Conditions : <code>f</code> continue sur [a, b] et <code>f(a)</code>, <code>f(b)</code> de <b>signes contraires</b>. On coupe l\'intervalle en deux et on garde la moitié où le signe change.') +
      hDF(`Tant que (b - a > eps) faire
   m ← (a + b) / 2
   Si (f(a) * f(m) <= 0) alors
      b ← m
   Sinon
      a ← m
   Fin Si
Fin Tant que
Retourner (a + b) / 2`, `def racine(f, a, b, eps):
    while b - a > eps:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return (a + b) / 2`) +
      hP('Exemple : racine de x² − 2 sur [0, 2] : ' + hEx('abs(racine(lambda x: x * x - 2, 0, 2, 0.001) - 2 ** 0.5) < 0.001', 'True', 'def racine(f, a, b, eps):\n    while b - a > eps:\n        m = (a + b) / 2\n        if f(a) * f(m) <= 0:\n            b = m\n        else:\n            a = m\n    return (a + b) / 2') + '. La largeur après k tours est <b>(b − a) / 2ᵏ</b>.')),
    Fsec('Somme de termes et optimisation',
      hDF(`// e ≈ 1 + 1/1! + 1/2! + ...
s ← 1 ; t ← 1 ; i ← 1
Tant que (t >= eps) faire
   t ← t / i
   s ← s + t
   i ← i + 1
Fin Tant que`, `s, t, i = 1.0, 1.0, 1
while t >= eps:
    t = t / i
    s = s + t
    i = i + 1`) +
      hDF(`// Optimisation par balayage
x ← a ; meilleur ← f(a) ; xm ← a
Tant que (x <= b) faire
   Si (f(x) > meilleur) alors
      meilleur ← f(x) ; xm ← x
   Fin Si
   x ← x + h
Fin Tant que`, `x, xm, meilleur = a, a, f(a)
while x <= b:
    if f(x) > meilleur:
        meilleur, xm = f(x), x
    x = x + h`, ['Maximum par balayage (pas h)', 'Python'])),
  ],
  pieges: [
    'Intervalle de départ <b>sans changement de signe</b> : la dichotomie ne trouve rien.',
    'Condition d\'arrêt à l\'envers : <code>b − a &lt; eps</code> au lieu de <code>b − a &gt; eps</code> pour <code>Tant que</code>.',
    'Comparer des réels avec <code>=</code>.',
    'Pas <code>h</code> trop grand : on rate le maximum ; trop petit : calcul très long.',
    'Oublier de retourner le <b>milieu</b> <code>(a + b) / 2</code> à la fin.',
    'Diviser des entiers sans penser au résultat réel (<code>div</code> au lieu de <code>/</code>).',
  ],
});

Y('info-fichiers', {
  sections: [
    Fsec('Cycle de vie d\'un fichier : ouvrir, utiliser, fermer',
      hP('<b>Nom physique</b> : le nom du fichier sur le disque ; <b>nom logique</b> : la variable (<code>f</code>) qui le représente. TDO : <code>f : Fichier texte</code> ; pour un fichier d\'enregistrements, TDNT : <code>Fich = Fichier de Eleve</code> puis <code>f : Fich</code>. Paramètre : <code>@f</code> si le module écrit, <code>f</code> s\'il ne fait que lire.') +
      hT(['Mode', 'Python', 'Effet'], [
        ['Lecture', hCode('"r"'), 'le fichier doit exister'],
        ['Écriture', hCode('"w"'), 'crée ou <b>efface</b> puis écrit'],
        ['Ajout', hCode('"a"'), 'écrit à la fin sans effacer'],
        ['Binaire', hCode('"rb" "wb" "ab"'), 'fichiers d\'enregistrements (pickle)'],
      ]) +
      hDF(`Ouvrir("notes.txt", f, "w")
// ... lire ou écrire ...
Fermer(f)`, `f = open("notes.txt", "w", encoding="utf-8")
# ... lire ou écrire ...
f.close()`, ['Algorithme', 'Python'])),
    Fsec('Fichier texte : une ligne = un enregistrement',
      hDF(`// Écriture
Pour i de 0 à n - 1 faire
   Ecrire_nl(f, nom[i] + ";" + convch(note[i]))
Fin Pour

// Lecture
Tant que non Fin_Fichier(f) faire
   Lire_Ligne(f, ligne)
Fin Tant que`, `# Écriture
f = open("notes.txt", "w", encoding="utf-8")
for i in range(n):
    f.write(nom[i] + ";" + str(note[i]) + "\\n")
f.close()

# Lecture
f = open("notes.txt", "r", encoding="utf-8")
for ligne in f:
    champs = ligne.strip().split(";")
f.close()`) +
      hP('Exemple : ' + hEx('"Aya;15.5\\n".strip().split(";")', '["Aya", "15.5"]') + '. <code>strip()</code> enlève le retour à la ligne ; <code>split(";")</code> sépare les champs.') +
      hCk('lire()', '["a;1", "b;2"]', 'def ecrire():\n    f = open("t.txt", "w", encoding="utf-8")\n    f.write("a;1\\nb;2\\n")\n    f.close()\n\ndef lire():\n    ecrire()\n    f = open("t.txt", "r", encoding="utf-8")\n    res = [l.strip() for l in f]\n    f.close()\n    return res')),
    Fsec('Fichier d\'enregistrements (binaire, pickle)',
      hDF(`Ouvrir("eleves.dat", f, "wb")
Ecrire(f, e)
...
Tant que non Fin_Fichier(f) faire
   Lire(f, e)
Fin Tant que`, `import pickle
f = open("eleves.dat", "wb")
pickle.dump({"nom": "Aya", "note": 15.5}, f)
f.close()

f = open("eleves.dat", "rb")
try:
    while True:
        e = pickle.load(f)
except EOFError:
    pass
f.close()`) +
      hCk('aller_retour()', '{"nom": "Aya", "note": 15.5}', 'import pickle\ndef aller_retour():\n    f = open("e.dat", "wb")\n    pickle.dump({"nom": "Aya", "note": 15.5}, f)\n    f.close()\n    f = open("e.dat", "rb")\n    e = pickle.load(f)\n    f.close()\n    return e') +
      hP('Un enregistrement écrit puis relu est identique. La fin du fichier est détectée par l\'exception <code>EOFError</code>.')),
  ],
  pieges: [
    'Oublier de <b>fermer</b> le fichier : les dernières données peuvent ne pas être écrites.',
    '<code>"w"</code> au lieu de <code>"a"</code> : le contenu précédent est effacé.',
    'Oublier <code>strip()</code> ou le <code>\\n</code> final : lignes collées ou « 15.5\\n » au lieu de « 15.5 ».',
    'Lire un fichier pickle sans <code>"rb"</code> (ou l\'écrire sans <code>"wb"</code>).',
    'Oublier la <b>conversion</b> : tout ce qu\'on lit dans un fichier texte est une chaîne.',
    'Ouvrir en lecture un fichier qui n\'existe pas : <code>FileNotFoundError</code>.',
  ],
});

Y('info-qt', {
  sections: [
    Fsec('Démarche : de la fenêtre au programme',
      hOL('Dessiner la fenêtre dans <b>Qt Designer</b> (Fichier → Nouveau → Main Window) et l\'enregistrer en fichier <code>.ui</code>.', 'Donner à chaque widget utile un <b>Object Name</b> (éditeur de propriétés) : c\'est ce nom qui apparaît dans le code. Prévisualiser avec <b>Ctrl + R</b>.', 'Écrire le programme Python qui <b>charge</b> le fichier .ui et <b>connecte</b> chaque bouton à un module.', 'Garder les calculs dans des fonctions séparées de l\'interface.') +
      hT(['Widget', 'Rôle'], [['Label', 'affichage (consigne, résultat)'], ['Line Edit', 'saisie de texte'], ['Push Button', 'action : son clic déclenche le traitement'], ['List Widget', 'liste d\'éléments']])),
    Fsec('Programmation événementielle',
      hT(['Notion', 'Définition', 'Exemple'], [['Événement', 'action de l\'utilisateur', 'clic sur un bouton'], ['Signal', 'événement produit par un widget', hCode('clicked()')], ['Slot', 'module appelé en réponse', hCode('def calculer(): …')], ['Connexion', 'signal → slot', hCode('f.b1.clicked.connect(calculer)')]]) +
      hP('Un signal <b>sans connexion</b> ne déclenche rien. Dans Qt Designer, <b>F4</b> (signaux et slots) connecte à un slot prédéfini : <code>clear()</code>, <code>close()</code>.')),
    Fsec('Le programme Python',
      hPy(`from PyQt5.QtWidgets import QApplication
from PyQt5.uic import loadUi

def calculer():
    ch = f.leNombre.text()
    if ch.isdecimal():
        f.lbResultat.setText(str(int(ch) * 2))
    else:
        f.lbResultat.setText("Entre un entier")

app = QApplication([])
f = loadUi("fenetre.ui")
f.show()
f.btCalculer.clicked.connect(calculer)
app.exec()`) +
      hT(['Opération', 'Syntaxe'], [['Lire une saisie', hCode('f.leNombre.text()')], ['Afficher un résultat', hCode('f.lbResultat.setText(chaîne)')], ['Vider une zone', hCode('f.leNombre.clear()')]]) +
      hP('Ordre : importations et <code>QApplication([])</code> en premier, modules définis <b>avant</b> leur <code>connect</code>, <code>app.exec()</code> <b>toujours en dernier</b>.')),
  ],
  pieges: [
    'L\'<b>Object Name</b> dans le code est différent de celui de Qt Designer (majuscules comprises).',
    '<code>text()</code> donne une chaîne : <code>int(f.c1.text())</code> pour calculer.',
    '<code>setText(5)</code> provoque une erreur : écrire <code>setText(str(5))</code>.',
    '<code>connect(bonjour())</code> exécute le module tout de suite : on écrit <code>connect(bonjour)</code>.',
    'Fichier <code>.ui</code> dans un autre dossier que le programme, ou nom mal écrit.',
    'Oublier de vérifier la saisie (<code>isdecimal()</code>) avant la conversion.',
  ],
});

// Programme complet d'informatique : 2ème année, 3ème année, Bac informatique, Bac économie et gestion.
// Les intitulés de chapitres suivent la structure du programme ; à valider avec les manuels officiels.
const B=(h,html,t,text)=>({h,html,note:{t,text:t==='trick'&&text.includes('|')?`<span>${text.split('|')[0]}</span> ${text.split('|')[1]}`:text}});
const F=(points,formula,pieges)=>({points,formula,pieges});
const X=(lvl,q,a)=>({lvl,q,a});
const N=(level,sections,part,chapter,title,id,min,blocks,fiche)=>S(level,sections,part,chapter,title,{id,min,blocks,fiche});
const SO=(level,sections,part,chapter,title)=>S(level,sections,part,chapter,title);
const V1=id=>LESSONS_V1.find(l=>l.id===id)||LESSONS_OLD.find(l=>l.id===id);
const MD=(id,part,chapter,sections)=>{const l=V1(id);l.subject=part;if(chapter)l.chapter=chapter;if(sections)l.sections=sections;return l};

const P2='Partie 1 : les bases du programme de 2ème année';
const P3='Programme de 3ème année';
const B1='Partie 1 : rappel des bases';
const B2='Partie 2 : trimestre 1';
const B3='Partie 3 : suite du programme du Bac';
const G1='Trimestre 1 : bases de données (Access)';
const G2='Trimestre 2 : analyse de données (Python et Pandas)';

const sp_chaine=N('3',I,P3,'Les sous-programmes : type numérique et chaîne de caractères','Les chaînes de caractères','info-sp-chaine',16,[
 B('Les fonctions prédéfinies',`<p>Une chaîne est une suite de caractères. Le premier caractère est <b>ch[0]</b>.</p><ul><li><b>long(ch)</b> : nombre de caractères</li><li><b>pos(ch1, ch2)</b> : position de ch1 dans ch2, ou −1 si absente</li><li><b>sous_chaîne(ch, d, f)</b> : caractères de d à f − 1</li><li><b>concat(ch1, ch2)</b> : colle deux chaînes</li><li><b>majus(ch)</b> : met en majuscules</li></ul>`,'idea','الشاينة كيما قطار: كل كاراكتر في كرسي عندو نمرة، والكرسي الأول نمرتو 0 موش 1.'),
 B('Parcourir une chaîne',`<p>Compter les voyelles d'une chaîne :</p><pre>nb ← 0
Pour i de 0 à long(ch) - 1 faire
   Si (pos(ch[i], "aeiouy") ≠ -1) alors
      nb ← nb + 1
   Fin Si
Fin Pour</pre>`,'warn','انتبه: في الشاينة نمشيو من 0 حتى long(ch) - 1. كان وصلت لـ long(ch) تطلعلك غلطة.'),
 B('Exemple : palindrome',`<pre>Fonction palin (ch : Chaîne) : Booléen
Début
   i ← 0 ; j ← long(ch) - 1
   Tant que (i &lt; j) ET (ch[i] = ch[j]) faire
      i ← i + 1 ; j ← j - 1
   Fin Tant que
   Retourner (i &gt;= j)
Fin</pre>`,'trick','فكرة|: نقارن أول حرف بآخر حرف، وبعد الثاني بما قبل الأخير، ونتقدّمو للوسط.')],
 F(['Premier caractère : ch[0]','long, pos, sous_chaîne, concat, majus','Parcours : de 0 à long(ch) - 1','Palindrome : comparer les extrémités'],'ch[0] … ch[long(ch) - 1]',['Commencer à 1 au lieu de 0','Dépasser long(ch) - 1','Confondre sous_chaîne(ch, d, f) (f exclu) et une longueur']));
const sp_tab=N('3',I,P3,'Les sous-programmes : type tableau à une dimension','Remplir, afficher, somme et maximum','info-sp-tableau',18,[
 B('Remplir et afficher',`<pre>Procédure Remplir (T : Tab ; n : Entier)
Début
   Pour i de 1 à n faire
      Lire(T[i])
   Fin Pour
Fin</pre><p>Le tableau modifié par la procédure reste modifié après l'appel.</p>`,'idea','الprocédure تعمّر التابلو، وبعد ما تخلص التابلو يبقى معمّر عندك في البرنامج الرئيسي.'),
 B('Somme et moyenne',`<pre>Fonction somme (T : Tab ; n : Entier) : Entier
Début
   s ← 0
   Pour i de 1 à n faire
      s ← s + T[i]
   Fin Pour
   Retourner s
Fin</pre><p>Moyenne : somme(T, n) / n.</p>`,'trick','قاعدة|: في الجمع s يبدا بـ 0. وللمعدّل اقسم على n بعد الboucle، موش داخلها.'),
 B('Maximum et sa position',`<pre>Fonction posmax (T : Tab ; n : Entier) : Entier
Début
   p ← 1
   Pour i de 2 to n faire
      Si (T[i] &gt; T[p]) alors p ← i
   Fin Pour
   Retourner p
Fin</pre>`,'warn','انتبه: نحفظو الposition p موش القيمة. القيمة نلقاوها بـ T[p].')],
 F(['Remplir : Pour + Lire(T[i])','Somme : s ← 0 puis s ← s + T[i]','Max : initialiser avec T[1]','Garder la position pour retrouver la valeur'],'s ← s + T[i]',['Initialiser le maximum avec 0 (faux si tout est négatif)','Diviser par n dans la boucle','Oublier de passer n au sous-programme']));
sp_tab.blocks[2].html=sp_tab.blocks[2].html.replace('2 to n','2 à n');
const fiche3=N('3',I,P3,'Fiche résumé : les modules incontournables','Les modules à connaître par cœur','info-fiche-3',12,[
 B('Saisies et remplissages',`<pre>Répéter
   Lire(note)
Jusqu'à (note &gt;= 0) ET (note &lt;= 20)</pre><p>Pour un tableau : Pour i de 1 à n faire, Lire(T[i]), Fin Pour.</p>`,'trick','المراقبة متاع الدخول|: كي تحب قيمة في مجال، استعمل Répéter … Jusqu\'à بالشرط الصحيح.'),
 B('Chaînes, tableaux, arithmétique',`<ul><li>Chaînes : long, pos, sous_chaîne, parcours de 0 à long − 1</li><li>Tableaux : somme, maximum, recherche, parcours de 1 à n</li><li>Arithmétique : PGCD (Euclide), nombre premier jusqu'à √n</li></ul>`,'idea','هذي الأربعة modules كل سنة تطلع في الدياڤوار. كان تعرفهم، نصف الخدمة خلصت.'),
 B('Réflexes',`<p>Avant d'écrire : quel sous-programme ? quels paramètres ? quel type de résultat ?</p>`,'warn','انتبه: الأول حدّد شنوة تحب (fonction ولا procédure)، وبعد اكتب الكود.')],
 F(['Saisie contrôlée : Répéter … Jusqu\'à','Chaîne : indices de 0','Tableau : indices de 1','PGCD : Euclide','Premier : tester jusqu\'à √n'],'Répéter … Jusqu\'à (condition valide)',['Mélanger les indices 0 et 1','Oublier d\'initialiser les compteurs','Choisir procédure au lieu de fonction']));

const bac_bases=N('4',I,B1,'Les bases de l\'algorithmique et de la programmation','De l\'algorithme à Python','info-bac-bases',20,[
 B('Les équivalences',`<ul><li>Affectation : <b>a ← 5</b> devient <b>a = 5</b></li><li>Écrire / Lire : <b>print(…)</b> / <b>int(input())</b></li><li>Si / Sinon : <b>if / else</b></li><li>Pour i de 1 à n : <b>for i in range(1, n + 1)</b></li><li>Tant que : <b>while</b></li><li>Fonction : <b>def f(x): … return …</b></li></ul>`,'idea','Python هو نفس الخوارزمية بكلمات أخرى. تعلّم الترجمة وصافي.'),
 B('Exemple traduit',`<pre>def somme(n):
    s = 0
    for i in range(1, n + 1):
        s = s + i
    return s</pre>`,'warn','انتبه: في range(1, n + 1) الحدّ الأخير ما يدخلش، هذا علاش نكتبو n + 1.'),
 B('Indentation',`<p>En Python, les blocs ne se terminent pas par Fin Si ou Fin Pour : c'est le <b>décalage</b> (4 espaces) qui indique ce qui est dans la boucle ou dans le if.</p>`,'trick','تذكّر|: الفراغات في بداية السطر هي اللي تعوّض Fin Si وFin Pour.')],
 F(['← devient =','Pour : for … in range(d, f + 1)','Tant que : while','Fonction : def … return','Les blocs sont définis par l\'indentation'],'range(d, f + 1) pour aller de d à f',['Oublier le : en fin de ligne','Mauvaise indentation','range(1, n) qui s\'arrête à n - 1']));
const bac_rech=N('4',I,B2,'Les sous-programmes : type tableau (algorithmes de recherche)','Recherche dans une liste en Python','info-bac-recherche',18,[
 B('Recherche séquentielle',`<pre>def present(L, x):
    i = 0
    while i &lt; len(L) and L[i] != x:
        i = i + 1
    return i &lt; len(L)</pre>`,'idea','نفس الخوارزمية متاع السنة اللي فاتت، كان الفرق الوحيد: الindices في Python يبداو من 0.'),
 B('Recherche dichotomique',`<pre>def dicho(L, x):
    d, f = 0, len(L) - 1
    while d &lt;= f:
        m = (d + f) // 2
        if L[m] == x:
            return m
        elif x &lt; L[m]:
            f = m - 1
        else:
            d = m + 1
    return -1</pre>`,'warn','انتبه: لازم الliste تكون مرتبة. و// في Python هو div.'),
 B('Minimum sans min()',`<pre>def minimum(L):
    m = L[0]
    for v in L:
        if v &lt; m:
            m = v
    return m</pre>`,'trick','ملاحظة|: for v in L يخليك تقرا القيم مباشرة بلا ما تستعمل الindice.')],
 F(['Indices de 0 à len(L) - 1','Séquentielle : while i < len(L) and L[i] != x','Dichotomique : liste triée, m = (d + f) // 2','Retourner -1 si absent'],'m = (d + f) // 2',['Accéder à L[len(L)]','Utiliser la dichotomie sur une liste non triée','Boucle infinie : oublier m ± 1']));
const bac_mat=N('4',I,B2,'Les tableaux à deux dimensions (les matrices)','Les matrices','info-bac-matrices',20,[
 B('Créer et lire',`<pre>n, m = 3, 4
M = [[0] * m for _ in range(n)]
M[1][2] = 7
print(M[1][2])</pre><p>M[i][j] est l'élément de la ligne i et de la colonne j.</p>`,'idea','المصفوفة كيما جدول: السطر (ligne) وبعد العمود (colonne). M[i][j] يعني السطر i والعمود j.'),
 B('Parcourir',`<pre>for i in range(n):
    for j in range(m):
        print(M[i][j], end=" ")
    print()</pre><p>Somme de la diagonale d'une matrice carrée :</p><pre>s = 0
for i in range(n):
    s = s + M[i][i]</pre>`,'trick','قاعدة|: matrice = boucle في boucle. الخارجية على السطور، والداخلية على الأعمدة.'),
 B('Le piège de la copie',`<p>N'écris jamais <b>[[0] * m] * n</b> : toutes les lignes seraient la <b>même</b> liste.</p>`,'warn','انتبه! [[0]*m]*n يعمل نفس السطر n مرات، وكان تبدّل سطر يتبدّلو الكل. استعمل for _ in range(n).')],
 F(['M[i][j] : ligne i, colonne j','Création : [[0] * m for _ in range(n)]','Parcours : deux boucles imbriquées','Diagonale principale : M[i][i]'],'M[i][j]',['Inverser i et j','[[0] * m] * n','Sortir des bornes range(n) ou range(m)']));
const bac_devoir=N('4',I,B2,'Devoirs de contrôle types','Se préparer au devoir de contrôle','info-bac-devoir',12,[
 B('Lire l\'énoncé',`<p>Souligne les données, les résultats demandés et les contraintes (types, bornes). Repère le sous-programme à écrire : fonction ou procédure.</p>`,'idea','اقرا الénoncé مرتين. في الأولى تفهم، وفي الثانية تشدّ الكلمات المفتاح: ماذا يعطيك؟ وماذا يطلب منك؟'),
 B('Analyser avant de coder',`<ul><li>Décompose le problème en modules</li><li>Écris le prototype de chaque module</li><li>Teste sur un petit exemple à la main</li></ul>`,'trick','فكرة|: جرّب الخوارزمية بقيم صغيرة (3 ولا 4 عناصر) قبل ما تكتبها نهائيا.'),
 B('Gérer le temps',`<p>Pour un devoir d'une heure : 5 minutes pour lire, le gros du temps sur la partie la plus rapportante, 5 minutes de relecture (initialisations, bornes, Fin Si).</p>`,'warn','انتبه: ما تقعدش برشا على سؤال واحد. كان تعلّقت، فوّت للسؤال الي بعد ورجعلو آخر الوقت.')],
 F(['Lire, souligner, découper en modules','Tester sur un petit exemple','Relire : initialisations, bornes, fermetures','Répartir le temps'],'Analyse → modules → algorithme → test',['Coder sans avoir analysé','Rester bloqué sur une seule question','Oublier de relire']));
const qt=N('4',I,B3,'Qt Designer','Créer une interface avec Qt Designer','info-qt',22,[
 B('Principe',`<p>Qt Designer permet de dessiner une fenêtre en glissant des widgets : QLabel, QLineEdit, QPushButton. Le dessin est enregistré dans un fichier <b>.ui</b>, chargé ensuite par le programme Python.</p>`,'idea','Qt Designer كيما ورقة رسم: ترسم الشاشة بالجرّ والإفلات، والكود تكتبو بعد.'),
 B('Charger l\'interface',`<pre>import sys
from PyQt5 import QtWidgets, uic

class Fen(QtWidgets.QMainWindow):
    def __init__(self):
        super().__init__()
        uic.loadUi("fenetre.ui", self)
        self.pushButton.clicked.connect(self.calculer)

    def calculer(self):
        n = int(self.lineEdit.text())
        self.label.setText(str(n * 2))

app = QtWidgets.QApplication(sys.argv)
f = Fen()
f.show()
sys.exit(app.exec_())</pre>`,'trick','الاسم|: كل widget عندو objectName (مثلا lineEdit). بنفس الاسم تتّصل بيه من الكود: self.lineEdit.'),
 B('Signaux et slots',`<p>Un <b>signal</b> (clicked) est émis quand on agit sur le widget. On le relie à une méthode avec <b>connect</b>. Lire un texte : <b>text()</b>. Afficher : <b>setText()</b>.</p>`,'warn','انتبه: text() ترجّع نص دايما. كان تحب رقم لازم تحوّلو بـ int(...) ولا float(...).')],
 F(['Fichier .ui dessiné dans Qt Designer','uic.loadUi("f.ui", self)','widget.clicked.connect(méthode)','text() lit, setText() écrit'],'bouton.clicked.connect(self.methode)',['Oublier de convertir text() en nombre','Mauvais objectName','Écrire connect(self.methode()) avec des parenthèses']));
const fiche_bac=N('4',I,B3,'Fiche résumé : les modules usuels','Les modules usuels en Python','info-fiche-bac',14,[
 B('Saisie contrôlée',`<pre>def saisie(a, b):
    n = int(input("n = "))
    while not (a &lt;= n &lt;= b):
        n = int(input("n = "))
    return n</pre>`,'trick','في Python تنجّم تكتب a <= n <= b مرة وحدة. هذا أسهل من الخوارزمية.'),
 B('Listes et chaînes',`<ul><li>Liste triée ? <b>all(L[i] &lt;= L[i+1] for i in range(len(L)-1))</b></li><li>Inverser une chaîne : <b>ch[::-1]</b></li><li>Voyelles : <b>ch.lower().count("a")</b> pour une lettre</li></ul>`,'idea','Python عندو أدوات جاهزة. لكن في الباك المطلوب برشا مرات تكتبها بيدك بالboucle.'),
 B('Arithmétique',`<pre>def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a</pre>`,'warn','انتبه: % هو mod و// هو div. وa, b = b, a % b تبدّل القيمتين مرة وحدة.')],
 F(['Saisie : while not (a <= n <= b)','Liste : indices de 0 à len - 1','pgcd : a, b = b, a % b','// quotient, % reste'],'a, b = b, a % b',['Confondre // et /','Oublier return','Mauvaises bornes de range']));

const ac1=N('4',['eco'],G1,'Chapitre 1 : concepts et création d\'une base de données','Tables, clés et relations','info-access-1',18,[
 B('Les mots à connaître',`<ul><li><b>Table</b> : un tableau d'informations (Élèves, Notes)</li><li><b>Champ</b> : une colonne (Nom, Classe)</li><li><b>Enregistrement</b> : une ligne</li><li><b>Clé primaire</b> : un champ qui identifie une ligne de façon unique</li></ul>`,'idea','الtable كيما كراس، الchamp عمود، الenregistrement سطر. والclé primaire هي النمرة اللي ما تتعاودش.'),
 B('Relier les tables',`<p>Une relation « un à plusieurs » relie la clé primaire d'une table à une <b>clé étrangère</b> de l'autre. Exemple : un élève (IdEleve) a plusieurs notes, donc Notes contient le champ IdEleve.</p>`,'trick','قاعدة|: في علاقة 1 إلى n، المفتاح الأجنبي يتحط دايما في الجهة متاع n.'),
 B('Intégrité référentielle',`<p>Elle interdit d'enregistrer une note pour un élève qui n'existe pas, et de supprimer un élève qui a encore des notes.</p>`,'warn','انتبه: فعّل Intégrité référentielle كي تعمل العلاقة، وإلا تنجّم تعمل notes لتلميذ ما فماش.')],
 F(['Table, champ, enregistrement','Clé primaire : valeur unique','Relation 1-n : clé étrangère côté n','Intégrité référentielle à activer'],'clé étrangère ↔ clé primaire',['Clé primaire en doublon','Clé étrangère du mauvais côté','Type de champ incohérent entre les deux tables']));
const ac2=N('4',['eco'],G1,'Chapitre 2 : requêtes de sélection','Requêtes de sélection','info-access-2',18,[
 B('Choisir et filtrer',`<pre>SELECT Nom, Classe
FROM Eleves
WHERE Classe = "4Eco";</pre><p>Dans la grille d'Access, c'est la ligne <b>Critères</b>.</p>`,'idea','SELECT يقلّك شنوة الأعمدة اللي تحب تشوفها، وWHERE يختار السطور اللي يحبو.'),
 B('Trier et calculer',`<pre>SELECT Nom, Note * 1.5 AS NoteCoef
FROM Notes
ORDER BY Note DESC;</pre>`,'trick','اختصار|: ORDER BY ... DESC باش ترتّب من الأكبر للأصغر. ASC من الأصغر.'),
 B('Regrouper',`<pre>SELECT Classe, Avg(Note) AS Moyenne
FROM Notes
GROUP BY Classe;</pre><p>Fonctions : Sum, Avg, Count, Min, Max.</p>`,'warn','انتبه: كي تستعمل GROUP BY، كل عمود في SELECT لازم يكون إما في GROUP BY إما داخل دالة كيما Avg.')],
 F(['SELECT … FROM … WHERE … ORDER BY','Alias : AS','Sum, Avg, Count, Min, Max','GROUP BY pour regrouper'],'SELECT … FROM … WHERE … GROUP BY …',['Colonne non agrégée absente de GROUP BY','Oublier les guillemets sur un texte','Critère WHERE sur une fonction d\'agrégation (il faut HAVING)']));
const ac3=N('4',['eco'],G1,'Chapitre 3 : requêtes action et importation','Requêtes action et importation','info-access-3',16,[
 B('Les requêtes action',`<ul><li><b>Ajout</b> : INSERT INTO</li><li><b>Mise à jour</b> : UPDATE … SET</li><li><b>Suppression</b> : DELETE FROM</li><li><b>Création de table</b> : à partir d'une sélection</li></ul><pre>UPDATE Produits
SET Prix = Prix * 1.1
WHERE Categorie = "Boisson";</pre>`,'idea','الrequête action تبدّل في الداتا نفسها، موش كان تشوفها. علاهذا تحذّر قبل ما تعمل Exécuter.'),
 B('Importer des données',`<p>Données externes &gt; Nouvelle source &gt; Fichier Excel ou texte. Vérifie la première ligne (noms de colonnes), le type de chaque champ et la clé primaire.</p>`,'trick','نصيحة|: قبل الاستيراد نظّف الfichier: بلا سطور فارغة وبلا خلايا مدموجة.'),
 B('Sécurité',`<p>Avant une mise à jour ou une suppression, lance d'abord la requête en <b>sélection</b> avec le même critère pour voir quelles lignes seront touchées.</p>`,'warn','انتبه: DELETE بلا WHERE يمسح الجدول الكل. جرّب دايما بـ SELECT الأول.')],
 F(['Ajout, mise à jour, suppression, création de table','WHERE limite les lignes touchées','Importer : vérifier en-têtes et types','Tester avec SELECT avant d\'exécuter'],'UPDATE table SET champ = valeur WHERE critère',['DELETE ou UPDATE sans WHERE','Importer sans contrôler les types','Clé primaire en doublon à l\'import']));
const exp=N('4',['eco'],G2,'Chapitre 4 : exporter les données d\'Access','Exporter les données vers CSV et Excel','info-export',12,[
 B('Pourquoi exporter ?',`<p>Python et Pandas lisent des fichiers. On exporte donc le résultat d'une requête Access vers <b>CSV</b> ou <b>Excel</b>.</p>`,'idea','Access يخزّن، وPython يحلّل. الexport هو الجسر بينهم.'),
 B('Réglages du CSV',`<p>En Tunisie, Excel utilise souvent le <b>point-virgule</b> comme séparateur. Choisis l'encodage <b>UTF-8</b> pour garder les accents.</p>`,'warn','انتبه: كان الséparateur غالط، الجدول الكل يطلع في عمود وحد. وكان الencodage غالط، الحروف العربية والفرنسية تتخرب.'),
 B('Nommer les fichiers',`<p>Exporte la requête (pas toute la table) quand tu as déjà filtré et calculé. Donne un nom clair : <b>ventes_2025.csv</b>.</p>`,'trick','ترتيب|: صدّر النتيجة النهائية متاع requête، موش الجدول الخام، وخلي الfichier في نفس الdossier متاع الscript.')],
 F(['Exporter une requête ou une table','CSV : séparateur ; ou ,','Encodage UTF-8','Fichier dans le dossier du script'],'Access → CSV → Pandas',['Mauvais séparateur','Mauvais encodage','Chemin de fichier faux']));
const pd1=N('4',['eco'],G2,'Chapitre 5 : Python minimum et premiers pas avec Pandas','Premiers pas avec Pandas','info-pandas-1',18,[
 B('Python minimum',`<pre>prix = [12.5, 8, 30]
total = 0
for p in prix:
    total = total + p
print(total)</pre>`,'idea','لازم تعرف 3 حاجات في Python باش تبدا مع Pandas: المتغيرات، الlistes، والboucle for.'),
 B('Lire un fichier',`<pre>import pandas as pd
df = pd.read_csv("ventes.csv", sep=";")
print(df.head())
print(df.shape)</pre><p><b>head()</b> montre les 5 premières lignes. <b>shape</b> donne (lignes, colonnes).</p>`,'trick','اللغة|: df هو الDataFrame، يعني الجدول متاعك في Python. head() باش تشوف شكلو بسرعة.'),
 B('Premier contrôle',`<p>Vérifie avec <b>df.columns</b> et <b>df.dtypes</b> que les colonnes et leurs types sont corrects.</p>`,'warn','انتبه: كان الأرقام تتقراو كنص، الحسابات تغلط. راجع dtypes قبل أي حاجة.')],
 F(['import pandas as pd','pd.read_csv("f.csv", sep=";")','head(), shape, columns, dtypes','DataFrame = tableau en Python'],'df = pd.read_csv("f.csv", sep=";")',['Oublier sep=";"','Nom de fichier erroné','Ne pas vérifier les types']));
const pd2=N('4',['eco'],G2,'Chapitre 6 : manipuler un DataFrame','Sélectionner, filtrer et trier','info-pandas-2',20,[
 B('Colonnes et lignes',`<pre>df["Produit"]
df[["Produit", "Prix"]]
df[df["Prix"] &gt; 50]
df.loc[0, "Produit"]</pre>`,'idea','df["Prix"] يعطيك عمود. df[df["Prix"] > 50] يعطيك كان السطور اللي الprix متاعهم أكبر من 50.'),
 B('Ajouter une colonne et trier',`<pre>df["TTC"] = df["HT"] * 1.19
df = df.sort_values("TTC", ascending=False)</pre>`,'trick','اختصار|: العملية على عمود تتطبّق على الكل مرة وحدة، بلا boucle.'),
 B('Plusieurs conditions',`<pre>df[(df["Prix"] &gt; 50) &amp; (df["Ville"] == "Tunis")]</pre>`,'warn','انتبه: في Pandas نستعملو & و| موش and/or، وكل شرط في parenthèses.')],
 F(['df["col"] : une colonne','df[condition] : filtrer','df["new"] = calcul : nouvelle colonne','sort_values(col, ascending=…)'],'df[(c1) & (c2)]',['and/or au lieu de &, |','Oublier les parenthèses','Oublier de réaffecter après sort_values']));
const pd3=N('4',['eco'],G2,'Chapitre 7 : analyser et représenter','Analyser et représenter les données','info-pandas-3',20,[
 B('Statistiques',`<pre>df["Note"].mean()
df["Note"].max()
df.describe()</pre>`,'idea','describe() يعطيك ملخص كامل: المعدّل، الأقل، الأكثر، في سطر وحد.'),
 B('Regrouper',`<pre>ca = df.groupby("Ville")["Montant"].sum()
print(ca)</pre><p>groupby regroupe les lignes par valeur, puis on applique sum, mean ou count.</p>`,'trick','نفس GROUP BY|: كيما في Access تقريبا، لكن بسطر Python.'),
 B('Dessiner',`<pre>import matplotlib.pyplot as plt
ca.plot(kind="bar")
plt.title("Chiffre d'affaires par ville")
plt.show()</pre>`,'warn','انتبه: بلا plt.show() ما يطلعلك حتى رسم. و kind="bar" للأعمدة، "line" للمنحنى.')],
 F(['mean, max, min, sum, describe','groupby(col)[val].agg','plot(kind="bar" ou "line")','plt.show() pour afficher'],'df.groupby("c")["v"].sum()',['Oublier plt.show()','groupby sans fonction d\'agrégation','Mauvais type de graphique']));

const hold=(id,part,chapter,sections)=>MD(id,part,chapter,sections);
const LESSONS_V2=[
 hold('info-operations',P2,'Les opérations élémentaires et les structures de données simples'),
 hold('info-controle',P2,'Les structures de contrôle simples'),
 hold('info-pour',P2,'Les structures de contrôle itératives (boucle Pour)'),
 hold('info-tableaux',P3,'Les tableaux à une dimension'),
 hold('info-tant-que',P3,'Les structures de contrôle itératives (Tant que)'),
 hold('info-sous-programmes',P3,'Les sous-programmes : type numérique et chaîne de caractères'),sp_chaine,
 sp_tab,
 hold('info-arith',P3,'Les sous-programmes : les algorithmes arithmétiques'),
 hold('info-recherche',P3,'Les sous-programmes : les algorithmes de recherche'),fiche3,
 bac_bases,bac_rech,bac_mat,
 hold('info-tri-bulles',B2,'Tri à bulles d\'un tableau à une dimension'),
 hold('info-tri-selection',B2,'Tri par sélection d\'un tableau à une dimension'),
 bac_devoir,SO('4',I,B2,'Devoirs de contrôle types','Sujets A, B et C corrigés'),SO('4',I,B2,'Devoirs de synthèse types','Sujets A, B et C corrigés'),
 hold('info-tri-insertion',B3,'Tri par insertion d\'un tableau à une dimension'),qt,
 SO('4',I,B3,'Préparation au Bac pratique','Sujets de bac pratique corrigés'),SO('4',I,B3,'Préparation au Bac théorique','Sujets de bac théorique corrigés'),fiche_bac,
 ac1,ac2,ac3,SO('4',['eco'],G1,'Devoirs types du trimestre 1','Devoirs pratiques et théoriques corrigés'),
 exp,pd1,pd2,pd3,SO('4',['eco'],G2,'Le script de révision Pandas','Les instructions Pandas à retenir')
];
const EX={
'info-operations':[X('Débutant','Soit a = 17 et b = 5. Donne a div b et a mod b.','<p>a div b = 3 et a mod b = 2, car 17 = 5 × 3 + 2.</p>'),X('Maîtrise','Lis un nombre de secondes s. Affiche-le en heures, minutes et secondes.','<pre>h ← s div 3600\nr ← s mod 3600\nm ← r div 60\nsec ← r mod 60\nÉcrire(h, " h ", m, " min ", sec, " s")</pre>')],
'info-controle':[X('Débutant','Lis un entier n. Dis s\'il est positif, négatif ou nul.','<pre>Si (n &gt; 0) alors Écrire("positif")\nSinon Si (n &lt; 0) alors Écrire("négatif")\nSinon Écrire("nul")\nFin Si</pre>'),X('Maîtrise','Lis trois entiers a, b, c. Affiche le plus grand.','<pre>m ← a\nSi (b &gt; m) alors m ← b Fin Si\nSi (c &gt; m) alors m ← c Fin Si\nÉcrire(m)</pre>')],
'info-pour':[X('Débutant','Affiche la table de multiplication de 7, de 1 à 10.','<pre>Pour i de 1 à 10 faire\n   Écrire("7 x ", i, " = ", 7 * i)\nFin Pour</pre>'),X('Maîtrise','Lis n. Affiche le nombre de diviseurs de n.','<pre>c ← 0\nPour i de 1 à n faire\n   Si (n mod i = 0) alors c ← c + 1 Fin Si\nFin Pour\nÉcrire(c)</pre>')],
'info-tableaux':[X('Débutant','Remplis un tableau T de 5 entiers, puis affiche leur somme.','<pre>s ← 0\nPour i de 1 à 5 faire\n   Lire(T[i])\n   s ← s + T[i]\nFin Pour\nÉcrire(s)</pre>'),X('Maîtrise','Compte les éléments strictement positifs d\'un tableau de n entiers.','<pre>c ← 0\nPour i de 1 à n faire\n   Si (T[i] &gt; 0) alors c ← c + 1 Fin Si\nFin Pour</pre>')],
'info-tant-que':[X('Débutant','Lis un entier n strictement positif, avec contrôle de saisie.','<pre>Lire(n)\nTant que (n &lt;= 0) faire\n   Lire(n)\nFin Tant que</pre>'),X('Maîtrise','Calcule la somme des chiffres d\'un entier n &gt; 0.','<pre>s ← 0\nTant que (n ≠ 0) faire\n   s ← s + n mod 10\n   n ← n div 10\nFin Tant que</pre>')],
'info-sous-programmes':[X('Débutant','Écris la fonction cube(x).','<pre>Fonction cube (x : Entier) : Entier\nDébut\n   Retourner x * x * x\nFin</pre>'),X('Maîtrise','Écris max2(a, b), puis utilise-la pour le plus grand de trois entiers.','<p>max2 retourne a si a &gt; b, sinon b. Alors max3(a, b, c) = max2(max2(a, b), c).</p>')],
'info-sp-chaine':[X('Débutant','Écris une fonction qui compte les espaces d\'une chaîne.','<pre>Fonction nbesp (ch : Chaîne) : Entier\nDébut\n   c ← 0\n   Pour i de 0 à long(ch) - 1 faire\n      Si (ch[i] = " ") alors c ← c + 1 Fin Si\n   Fin Pour\n   Retourner c\nFin</pre>'),X('Maîtrise','Écris une fonction qui retourne la chaîne inversée.','<pre>Fonction inverse (ch : Chaîne) : Chaîne\nDébut\n   r ← ""\n   Pour i de 0 à long(ch) - 1 faire\n      r ← concat(ch[i], r)\n   Fin Pour\n   Retourner r\nFin</pre>')],
'info-sp-tableau':[X('Débutant','Écris la fonction somme(T, n).','<p>Initialise s à 0, parcours de 1 à n avec s ← s + T[i], puis retourne s.</p>'),X('Maîtrise','Écris la fonction posmin(T, n) qui retourne la position du minimum.','<p>Même modèle que posmax, en remplaçant &gt; par &lt; : p ← 1, puis Si T[i] &lt; T[p] alors p ← i.</p>')],
'info-arith':[X('Débutant','Calcule pgcd(24, 36) avec Euclide.','<p>24 mod 36 donne 24 → (36, 24). 36 mod 24 = 12 → (24, 12). 24 mod 12 = 0 → pgcd = 12.</p>'),X('Maîtrise','Un nombre est parfait si la somme de ses diviseurs propres est égale à lui-même (6, 28). Écris parfait(n).','<pre>Fonction parfait (n : Entier) : Booléen\nDébut\n   s ← 0\n   Pour i de 1 à n div 2 faire\n      Si (n mod i = 0) alors s ← s + i Fin Si\n   Fin Pour\n   Retourner (s = n)\nFin</pre>')],
'info-recherche':[X('Débutant','Combien de comparaisons au plus pour une recherche dichotomique dans 1000 éléments ?','<p>Environ log₂(1000) ≈ 10 : à chaque étape, on divise l\'intervalle par 2.</p>'),X('Maîtrise','Écris une fonction qui retourne la position de x dans un tableau trié, ou 0 si absent.','<p>Reprends la dichotomie : si T[m] = x, retourne m. Si la boucle se termine sans trouver, retourne 0.</p>')],
'info-fiche-3':[X('Débutant','Écris la saisie contrôlée d\'une note entre 0 et 20.','<pre>Répéter\n   Lire(note)\nJusqu\'à (note &gt;= 0) ET (note &lt;= 20)</pre>'),X('Maîtrise','Écris une fonction qui retourne vrai si un tableau est trié par ordre croissant.','<pre>i ← 1\nTant que (i &lt; n) ET (T[i] &lt;= T[i+1]) faire\n   i ← i + 1\nFin Tant que\nRetourner (i = n)</pre>')],
'info-bac-bases':[X('Débutant','Traduis en Python : Pour i de 1 à 5 faire Écrire(i * i).','<pre>for i in range(1, 6):\n    print(i * i)</pre>'),X('Maîtrise','Écris en Python la fonction premier(n).','<pre>def premier(n):\n    if n &lt; 2:\n        return False\n    i = 2\n    while i * i &lt;= n:\n        if n % i == 0:\n            return False\n        i = i + 1\n    return True</pre>')],
'info-bac-recherche':[X('Débutant','Trouve le minimum d\'une liste sans utiliser min().','<p>Initialise m à L[0], parcours la liste et remplace m dès qu\'une valeur est plus petite.</p>'),X('Maîtrise','Compte combien de fois le maximum apparaît dans une liste.','<pre>def nb_max(L):\n    m = L[0]\n    c = 0\n    for v in L:\n        if v &gt; m:\n            m = v\n            c = 1\n        elif v == m:\n            c = c + 1\n    return c</pre>')],
'info-bac-matrices':[X('Débutant','Crée une matrice 3 × 3 remplie de zéros.','<pre>M = [[0] * 3 for _ in range(3)]</pre>'),X('Maîtrise','Calcule la somme de la diagonale principale d\'une matrice carrée n × n.','<pre>s = 0\nfor i in range(n):\n    s = s + M[i][i]</pre>')],
'info-tri-bulles':[X('Débutant','Applique la première passe du tri à bulles sur [5, 2, 4, 1].','<p>(5,2) échangés : [2,5,4,1]. (5,4) échangés : [2,4,5,1]. (5,1) échangés : [2,4,1,5].</p>'),X('Maîtrise','Modifie l\'algorithme pour trier par ordre décroissant.','<p>Remplace la condition T[i] &gt; T[i+1] par T[i] &lt; T[i+1].</p>')],
'info-tri-selection':[X('Débutant','Applique le tour i = 1 du tri par sélection sur [4, 3, 1, 2].','<p>Le minimum est 1 en position 3. On échange T[1] et T[3] : [1, 3, 4, 2].</p>'),X('Maîtrise','Combien d\'échanges au maximum pour trier n éléments ?','<p>Au plus n − 1, un par tour de la boucle externe.</p>')],
'info-bac-devoir':[X('Débutant','Cite trois étapes de l\'analyse d\'un problème.','<p>Identifier les données et les résultats, découper en modules, écrire l\'algorithme de chaque module.</p>'),X('Maîtrise','Découpe en modules : « afficher les élèves dont la note dépasse la moyenne de la classe ».','<p>Module 1 : remplir le tableau des notes. Module 2 : calculer la moyenne (fonction). Module 3 : afficher les élèves dont la note dépasse la moyenne (procédure).</p>')],
'info-tri-insertion':[X('Débutant','Déroule le tri par insertion sur [3, 1, 2].','<p>i = 2 : x = 1, on décale 3 → [1, 3, 2]. i = 3 : x = 2, on décale 3 → [1, 2, 3].</p>'),X('Maîtrise','Pourquoi le tri par insertion est-il rapide sur un tableau presque trié ?','<p>La boucle Tant que décale très peu d\'éléments, parfois aucun : le nombre d\'opérations se rapproche de n.</p>')],
'info-qt':[X('Débutant','Quel signal d\'un QPushButton correspond au clic ?','<p>Le signal <b>clicked</b> : self.bouton.clicked.connect(self.methode).</p>'),X('Maîtrise','Comment lire un entier saisi dans un QLineEdit nommé leAge ?','<pre>age = int(self.leAge.text())</pre>')],
'info-fiche-bac':[X('Débutant','Écris la saisie contrôlée d\'un mois entre 1 et 12 en Python.','<pre>m = int(input())\nwhile not (1 &lt;= m &lt;= 12):\n    m = int(input())</pre>'),X('Maîtrise','Écris une fonction qui retourne True si une liste est triée par ordre croissant.','<pre>def triee(L):\n    for i in range(len(L) - 1):\n        if L[i] &gt; L[i + 1]:\n            return False\n    return True</pre>')],
'info-access-1':[X('Débutant','Pourquoi une table doit-elle avoir une clé primaire ?','<p>Pour identifier chaque enregistrement de façon unique et permettre les relations avec d\'autres tables.</p>'),X('Maîtrise','Un élève a plusieurs notes. Quelle clé étrangère faut-il ?','<p>Notes(IdNote, IdEleve, Matiere, Note) : IdEleve est la clé étrangère qui référence Eleves(IdEleve).</p>')],
'info-access-2':[X('Débutant','Affiche les élèves de la classe 4Eco.','<pre>SELECT * FROM Eleves WHERE Classe = "4Eco";</pre>'),X('Maîtrise','Affiche la moyenne des notes par classe.','<pre>SELECT Eleves.Classe, Avg(Notes.Note) AS Moyenne\nFROM Eleves INNER JOIN Notes ON Eleves.IdEleve = Notes.IdEleve\nGROUP BY Eleves.Classe;</pre>')],
'info-access-3':[X('Débutant','Quelle requête action augmente tous les prix de 10 % ?','<pre>UPDATE Produits SET Prix = Prix * 1.1;</pre>'),X('Maîtrise','Quelles étapes pour importer un fichier Excel dans Access ?','<p>Données externes, Excel, choisir le fichier, cocher « première ligne = en-têtes », vérifier types et clé primaire, nommer la table, terminer.</p>')],
'info-export':[X('Débutant','Quel séparateur utilise souvent un CSV français ?','<p>Le point-virgule (;).</p>'),X('Maîtrise','Quelle instruction lit un CSV en point-virgule avec accents ?','<pre>df = pd.read_csv("f.csv", sep=";", encoding="utf-8")</pre>')],
'info-pandas-1':[X('Débutant','À quoi sert df.head() ?','<p>À afficher les 5 premières lignes du DataFrame.</p>'),X('Maîtrise','Comment connaître le nombre de lignes et de colonnes ?','<p>df.shape donne (lignes, colonnes). len(df) donne le nombre de lignes.</p>')],
'info-pandas-2':[X('Débutant','Sélectionne les produits dont le prix dépasse 50.','<pre>df[df["Prix"] &gt; 50]</pre>'),X('Maîtrise','Ajoute une colonne TTC (TVA 19 %) et trie du plus cher au moins cher.','<pre>df["TTC"] = df["HT"] * 1.19\ndf = df.sort_values("TTC", ascending=False)</pre>')],
'info-pandas-3':[X('Débutant','Calcule la moyenne de la colonne Note.','<pre>df["Note"].mean()</pre>'),X('Maîtrise','Calcule le chiffre d\'affaires par ville et dessine un diagramme en barres.','<pre>ca = df.groupby("Ville")["Montant"].sum()\nca.plot(kind="bar")\nplt.show()</pre>')]
};


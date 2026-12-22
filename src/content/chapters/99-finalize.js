// Applique le contenu détaillé aux chapitres du programme.
(function () {
  const gone = 'info-sp-chaine'; // les chaînes de caractères sont maintenant dans « Opérations élémentaires et types de données »
  const i = LESSONS.findIndex(l => l.id === gone);
  if (i >= 0) LESSONS.splice(i, 1);
  for (const k in TOC) TOC[k] = TOC[k].filter(e => e.id !== gone);
  LESSONS.forEach(l => {
    const c = CHAPTERS[l.id];
    if (!c) throw new Error('Chapitre sans contenu détaillé : ' + l.id);
    l.title = c.title || l.title;
    l.blocks = c.blocks;
    l.ex = c.ex;
    const f = FICHES[l.id];
    if (!f) throw new Error('Fiche de révision manquante : ' + l.id);
    l.fiche = f;
    l.py = null;
    l.min = c.min || Math.max(15, c.blocks.length * 3);
  });
})();

// Configuration publique (sans secret) : projet Supabase et coordonnées bancaires affichées à l'élève.
// La clé « publishable » est faite pour être publique : la sécurité vient des règles RLS de supabase/schema.sql.
window.FH_CONFIG = {
  SUPABASE_URL: 'https://yveyierdupqispuwkvgb.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_VXshAByaR1ltHi8VeSXscw_rJdBHLiC',
  // Remplace par TES coordonnées. Le RIB s'affiche dans la fenêtre d'abonnement.
  PAYMENT: {
    holder: 'Nada El kamel',
    rib: '03301030011200006753',
    bank: 'Banque Nationale Agricole',
    d17: '26155654',
  },
};

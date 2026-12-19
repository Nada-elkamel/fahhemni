// Configuration publique (sans secret) : projet Supabase et coordonnées bancaires affichées à l'élève.
// La clé « publishable » est faite pour être publique : la sécurité vient des règles RLS de supabase/schema.sql.
window.FH_CONFIG = {
  SUPABASE_URL: 'https://vqtpurnrubqrvyxyumwo.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_5rfu3GsobBZhCSQT8hUVTg_Fgq5qfoH',
  // Remplace par TES coordonnées. Le RIB s'affiche dans la fenêtre d'abonnement.
  PAYMENT: {
    holder: 'VOTRE NOM OU RAISON SOCIALE',
    rib: 'VOTRE-RIB-A-20-CHIFFRES',
    bank: 'VOTRE BANQUE',
  },
};

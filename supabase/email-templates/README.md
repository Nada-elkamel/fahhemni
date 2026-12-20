# E-mails envoyés aux élèves

À coller dans Supabase : **Authentication**, **Emails**, **Templates**. Pour chaque modèle, remplace l'objet et le contenu (onglet « Source ») par ceux d'ici.

| Modèle Supabase | Objet | Contenu |
|---|---|---|
| Confirm sign up | `Confirme ton compte Fahhemni` | `confirm-signup.html` |
| Reset password | `Nouveau mot de passe Fahhemni` | `reset-password.html` |
| Change email address | `Confirme ta nouvelle adresse e-mail Fahhemni` | `change-email.html` |

Les modèles « Magic link », « Invite user » et « Reauthentication » ne sont pas utilisés par le site.

Variables disponibles : `{{ .ConfirmationURL }}` (le lien), `{{ .Email }}`, `{{ .SiteURL }}`, `{{ .Token }}` (code à 6 chiffres).

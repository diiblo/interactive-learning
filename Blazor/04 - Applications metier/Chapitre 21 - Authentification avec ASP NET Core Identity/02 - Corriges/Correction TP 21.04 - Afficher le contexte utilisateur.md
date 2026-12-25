---
type: corrige
parcours: blazor
lot: 7
chapitre: 21
atelier: 21.04
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 21.04 — Afficher le contexte utilisateur

## Démarche attendue

Le composant `AuthorizeView` fournit un `AuthenticationState` au contenu Authorized. Exemple : `<Authorized Context="auth">@auth.User.Identity?.Name</Authorized>`.

## Vérification

**Résultat attendu :** Les deux états sont exclusifs et changent après connexion/déconnexion.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Adapter l’interface selon que la session est authentifiée. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/01 - Ateliers/TP 21.04 - Afficher le contexte utilisateur|Retour au TP]] · [[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]

---
type: corrige
parcours: blazor
lot: 7
chapitre: 21
atelier: 21.05
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 21.05 — Proteger une route

## Démarche attendue

`@attribute [Microsoft.AspNetCore.Authorization.Authorize]` sur la page. Vérifie la prise en charge d’autorisation dans le routeur/SSR ; masquer un lien de menu seul ne constitue pas une protection.

## Vérification

**Résultat attendu :** Anonyme refusé ou redirigé conformément au modèle ; connecté autorisé.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Refuser directement une page aux personnes anonymes. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/01 - Ateliers/TP 21.05 - Proteger une route|Retour au TP]] · [[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]

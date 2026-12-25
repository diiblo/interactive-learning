---
type: corrige
parcours: blazor
lot: 7
chapitre: 21
atelier: 21.06
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 21.06 — Auditer les secrets et acces

## Démarche attendue

Secrets via `dotnet user-secrets` ou variables d’environnement, sans commit. Les opérations SQL appliquent un filtre serveur sur propriétaire, en plus de `[Authorize]`. Les rôles et policies viendront au chapitre 22.

## Vérification

**Résultat attendu :** Aucun mot de passe/secret stocké en clair dans Git ; principe de filtrage par UserId côté serveur documenté.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Éviter les fuites de secrets et distinguer interface et sécurité serveur. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/01 - Ateliers/TP 21.06 - Auditer les secrets et acces|Retour au TP]] · [[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]

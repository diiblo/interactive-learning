---
type: corrige
parcours: blazor
lot: 7
chapitre: 21
atelier: 21.02
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 21.02 — Reperer les services Identity

## Démarche attendue

Le modèle contient généralement un `IdentityUser` dérivé, un contexte EF Identity et des services configurés pour les cookies. Repère les vrais noms générés : ne recopie pas une configuration ancienne.

## Vérification

**Résultat attendu :** Le schéma distingue base de comptes, cookie/authentification, circuit Blazor et contrôles d’accès.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Comprendre qui gère compte, session et persistance. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/01 - Ateliers/TP 21.02 - Reperer les services Identity|Retour au TP]] · [[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]

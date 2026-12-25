---
type: corrige
parcours: blazor
lot: 7
chapitre: 19
atelier: 19.03
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 19.03 — Editer un produit existant

## Démarche attendue

Utilise `@page "/produits/edition/{id:int}"` et `[Parameter] public int Id {get;set;}` ; récupère le produit via le service, puis construis un nouveau DTO. Ne crée pas un produit quand la route pointe vers un ID manquant.

## Vérification

**Résultat attendu :** Le formulaire s’ouvre sur les valeurs persistées ; un ID inconnu n’ouvre pas un formulaire vierge.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Préremplir sans exposer une entité EF suivie au composant. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.03 - Editer un produit existant|Retour au TP]] · [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]

---
type: corrige
parcours: blazor
lot: 7
chapitre: 19
atelier: 19.05
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 19.05 — Valider une regle metier

## Démarche attendue

Le service vérifie `string.IsNullOrWhiteSpace(dto.Nom)` et `await db.Categories.AnyAsync(c => c.Id == dto.CategorieId)`. Retourne un résultat métier ou lève une exception attendue capturée dans la couche UI.

## Vérification

**Résultat attendu :** La base ne contient aucune nouvelle ligne invalide ; le message n’affiche pas l’exception SQL brute.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Refuser un nom composé d’espaces et une catégorie inexistante. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.05 - Valider une regle metier|Retour au TP]] · [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]

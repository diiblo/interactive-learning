---
type: corrige
parcours: blazor
lot: 7
chapitre: 20
atelier: 20.03
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 20.03 — Trier de facon stable

## Démarche attendue

Utilise `switch (tri)` avec `Nom`, `Prix` comme seuls choix ; `OrderBy(p=>p.Nom).ThenBy(p=>p.Id)` et `OrderByDescending(p=>p.Prix).ThenBy(p=>p.Id)`.

## Vérification

**Résultat attendu :** Aucune colonne inconnue acceptée ; ordre stable entre deux lignes de même valeur.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Créer un tri ascendant et descendant sur nom ou prix. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/01 - Ateliers/TP 20.03 - Trier de facon stable|Retour au TP]] · [[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]

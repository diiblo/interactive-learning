---
type: corrige
parcours: blazor
lot: 7
chapitre: 20
atelier: 20.01
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 20.01 — Rechercher par nom

## Démarche attendue

Sur les données en mémoire, utilise `Nom.Contains(terme.Trim(), StringComparison.OrdinalIgnoreCase)` ; ne fais pas cela directement dans une requête EF si le provider ne le traduit pas.

## Vérification

**Résultat attendu :** Même résultat pour `clav` et `CLAV`, zéro ligne et message dédié pour une recherche sans résultat.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Proposer une recherche insensible à la casse sur le catalogue de démonstration. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/01 - Ateliers/TP 20.01 - Rechercher par nom|Retour au TP]] · [[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]

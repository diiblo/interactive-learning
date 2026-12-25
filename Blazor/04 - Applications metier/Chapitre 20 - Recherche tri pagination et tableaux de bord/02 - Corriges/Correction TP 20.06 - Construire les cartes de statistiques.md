---
type: corrige
parcours: blazor
lot: 7
chapitre: 20
atelier: 20.06
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 20.06 — Construire les cartes de statistiques

## Démarche attendue

`Count()`, `Sum(p=>p.Prix*p.Stock)` et `Count(p=>p.Stock<5)`. Choisis explicitement une portée : totale ou filtrée. Avec le CSV fourni, résultats attendus : 8 produits, 1 583,20 € de valeur de stock, 3 références à stock faible.

## Vérification

**Résultat attendu :** Les trois cartes présentent valeurs et unités ; un filtre appliqué ne change pas les totaux globaux sauf si l’écran précise qu’il calcule sur l’ensemble filtré.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Afficher trois KPI cohérents avec les données métier. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/01 - Ateliers/TP 20.06 - Construire les cartes de statistiques|Retour au TP]] · [[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]

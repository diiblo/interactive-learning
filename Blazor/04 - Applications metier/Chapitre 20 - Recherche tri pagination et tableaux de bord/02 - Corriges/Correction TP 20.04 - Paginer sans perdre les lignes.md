---
type: corrige
parcours: blazor
lot: 7
chapitre: 20
atelier: 20.04
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 20.04 — Paginer sans perdre les lignes

## Démarche attendue

Applique `Skip((page-1)*5).Take(5)` **après** filtre et tri. Calcule `totalPages = Math.Max(1, (int)Math.Ceiling(total/5d))`.

## Vérification

**Résultat attendu :** Les 12 IDs sont affichés une seule fois au total ; aucune page vide en navigation normale.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Naviguer par pages de cinq produits en conservant les filtres. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/01 - Ateliers/TP 20.04 - Paginer sans perdre les lignes|Retour au TP]] · [[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]

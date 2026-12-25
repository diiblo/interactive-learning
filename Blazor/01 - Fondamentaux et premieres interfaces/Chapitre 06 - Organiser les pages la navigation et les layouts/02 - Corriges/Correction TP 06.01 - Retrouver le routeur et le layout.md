---
type: corrige
parcours: blazor
chapitre: 6
partie: 1
atelier: 1
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 06.01 : Retrouver le routeur et le layout

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

`Router` sélectionne le composant routable, `RouteView` l’affiche avec son layout par défaut, `MainLayout` encadre la page et `@Body` reçoit le contenu. Si le modèle diffère, analyse ses éléments équivalents sans effacer ses options.

## Vérifications à effectuer

1. La route et le layout sont distingués.

2. `@Body` est identifié.

3. Aucun comportement n’a été cassé.

## Point à retenir

Une page peut utiliser un layout différent du layout par défaut.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/01 - Ateliers/TP 06.01 - Retrouver le routeur et le layout|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

---
type: corrige
parcours: blazor
chapitre: 5
partie: 1
atelier: 5
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 05.05 : Extraire un composant BadgeParcours

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

Fichier `BadgeParcours.razor` :
```razor
<span class="badge bg-primary">Parcours Blazor</span>
```
Dans les pages :
```razor
@using BlazorLab.Components.Shared
<BadgeParcours />
```
Le badge n’a pas de directive `@page`.

## Vérifications à effectuer

1. Le badge s’affiche à deux endroits.

2. Un seul fichier porte son HTML.

3. Le composant n’a pas sa propre URL.

## Point à retenir

Un composant `.razor` doit être accessible dans l’espace de noms de la page.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/01 - Ateliers/TP 05.05 - Extraire un composant BadgeParcours|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

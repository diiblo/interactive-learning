---
type: corrige
parcours: blazor
chapitre: 5
partie: 1
atelier: 1
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 05.01 : Afficher une variable avec Razor

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

```razor
<p>Formation : @nomFormation</p>
@code {
    private string nomFormation = "Blazor de A à Z";
}
```
Ce code s’intègre dans la page qui garde `@page "/parcours"`.

## Vérifications à effectuer

1. La valeur affichée vient de la variable.

2. La route `/parcours` existe toujours.

3. Le projet compile.

## Point à retenir

La variable C# ne s’écrit pas entre guillemets dans le balisage Razor.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/01 - Ateliers/TP 05.01 - Afficher une variable avec Razor|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

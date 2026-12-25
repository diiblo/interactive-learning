---
type: corrige
parcours: blazor
chapitre: 5
partie: 1
atelier: 4
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 05.04 : Vérifier expressions et encodage HTML

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

```razor
<p>@texteTest</p>
@code {
    private string texteTest = "<b>Texte</b>";
}
```
Razor encode les caractères dangereux au rendu ; l’utilisateur voit le texte avec ses balises littérales et non un élément `<b>` interprété.

## Vérifications à effectuer

1. Le texte est affiché littéralement.

2. Aucun HTML brut n’a été injecté.

3. Tu peux expliquer l’encodage automatique.

## Point à retenir

L’affichage de texte n’est pas une permission d’exécuter du HTML saisi.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/01 - Ateliers/TP 05.04 - Vérifier expressions et encodage HTML|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

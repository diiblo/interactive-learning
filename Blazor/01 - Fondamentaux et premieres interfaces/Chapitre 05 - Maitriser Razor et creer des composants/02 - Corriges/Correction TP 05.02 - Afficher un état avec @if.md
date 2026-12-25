---
type: corrige
parcours: blazor
chapitre: 5
partie: 1
atelier: 2
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 05.02 : Afficher un état avec @if

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

```razor
@if (coursPret)
{
    <p>Parcours prêt.</p>
}
else
{
    <p>Préparation en cours.</p>
}
@code {
    private bool coursPret = true;
}
```
Si `@code` existe déjà, ajoute simplement le champ dedans.

## Vérifications à effectuer

1. Les deux branches ont été observées successivement.

2. Un seul booléen contrôle le rendu.

3. Le projet compile.

## Point à retenir

Évite deux blocs `@code` concurrents lorsque tu peux regrouper les champs.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/01 - Ateliers/TP 05.02 - Afficher un état avec @if|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

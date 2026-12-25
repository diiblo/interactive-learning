---
type: corrige
parcours: blazor
chapitre: 5
partie: 1
atelier: 6
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 05.06 : Assembler CarnetDev V2 côté Razor

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

```razor
@page "/parcours"
@using BlazorLab.Components.Shared
<PageTitle>Mon parcours — CarnetDev</PageTitle>
<BadgeParcours />
<h1>Mon parcours</h1>
<p>Formation : @nomFormation</p>
@if (coursPret)
{
    <p>Parcours prêt.</p>
}
<ol>
    @foreach (var item in chapitres)
    {
        <li>@item</li>
    }
</ol>
@code {
    private string nomFormation = "Blazor de A à Z";
    private bool coursPret = true;
    private readonly List<string> chapitres = ["01 — Blazor", "02 — Environnement", "03 — CarnetDev"];
}
```

## Vérifications à effectuer

1. Une liste générée remplace la répétition.

2. Le badge vient du composant partagé.

3. `dotnet build` est réussi ou toute anomalie est décrite.

## Point à retenir

La correction est un état cible : adapte-la aux améliorations déjà présentes dans ton site.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/01 - Ateliers/TP 05.06 - Assembler CarnetDev V2 côté Razor|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

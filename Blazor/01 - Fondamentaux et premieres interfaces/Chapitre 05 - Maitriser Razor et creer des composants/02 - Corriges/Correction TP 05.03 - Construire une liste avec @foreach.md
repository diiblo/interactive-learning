---
type: corrige
parcours: blazor
chapitre: 5
partie: 1
atelier: 3
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 05.03 : Construire une liste avec @foreach

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

```razor
<ol>
    @foreach (var item in chapitres)
    {
        <li>@item</li>
    }
</ol>
@code {
    private readonly List<string> chapitres =
        ["01 — Blazor", "02 — Environnement", "03 — CarnetDev"];
}
```

## Vérifications à effectuer

1. Le nombre de `<li>` correspond au nombre d’éléments.

2. La page ne contient plus trois `<li>` copiés.

3. Le test avec un quatrième élément est documenté.

## Point à retenir

Ne confonds pas le nom `chapitres` et le texte de chaque `item`.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/01 - Ateliers/TP 05.03 - Construire une liste avec @foreach|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

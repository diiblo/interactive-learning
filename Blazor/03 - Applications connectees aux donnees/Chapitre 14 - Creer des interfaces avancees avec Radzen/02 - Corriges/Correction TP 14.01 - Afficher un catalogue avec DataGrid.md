---
type: corrige
parcours: blazor
chapitre: 14
partie: 3
lot: 5
atelier: 1
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 14.01 : Afficher un catalogue avec DataGrid

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

Modèle :
```csharp
namespace BlazorLab.Models;
public sealed class RessourceDev
{
    public int Id { get; set; }
    public string Titre { get; set; } = "";
    public string Categorie { get; set; } = "";
    public int DureeMinutes { get; set; }
}
```

Composant `Catalogue.razor` minimal :
```razor
@page "/catalogue"
@rendermode InteractiveServer
@using BlazorLab.Models
<RadzenDataGrid TItem="RessourceDev" Data="@items">
    <Columns>
        <RadzenDataGridColumn TItem="RessourceDev" Property="Titre" Title="Titre" />
        <RadzenDataGridColumn TItem="RessourceDev" Property="Categorie" Title="Catégorie" />
        <RadzenDataGridColumn TItem="RessourceDev" Property="DureeMinutes" Title="Minutes" />
    </Columns>
</RadzenDataGrid>
@code {
    private List<RessourceDev> items = new()
    {
        new() { Id=1, Titre="Razor", Categorie="Blazor", DureeMinutes=25 },
        new() { Id=2, Titre="DI", Categorie="C#", DureeMinutes=35 },
        new() { Id=3, Titre="Formulaires", Categorie="Blazor", DureeMinutes=45 },
        new() { Id=4, Titre="Layout", Categorie="Blazor", DureeMinutes=20 }
    };
}
```

## Pourquoi cela fonctionne

Les colonnes décrivent explicitement le modèle de données, ce qui réduit les erreurs de types.

## Vérification personnelle

- Quatre ressources sont présentes dans le modèle.
- Les trois colonnes ont les bons en-têtes.
- Aucune erreur de correspondance de propriété.

**Test complémentaire :** Changer `Property="Titre"` en `Property="Nom"` et constater la colonne incorrecte ; revenir au nom réel.

---

[[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.01 - Afficher un catalogue avec DataGrid|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

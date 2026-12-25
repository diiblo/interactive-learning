---
type: corrige
parcours: blazor
chapitre: 15
partie: 3
lot: 5
atelier: 5
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 15.05 : Refactoriser le catalogue Radzen

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

`Catalogue.razor` :
```razor
@page "/catalogue-service"
@rendermode InteractiveServer
@using BlazorLab.Models
@inject BlazorLab.Services.IResourceService Resources

<RadzenButton Text="Ajouter un exemple" Click="@Ajouter" />
<RadzenDataGrid TItem="RessourceDev" Data="@items">
    <Columns>
        <RadzenDataGridColumn TItem="RessourceDev" Property="Titre" Title="Titre" />
    </Columns>
</RadzenDataGrid>
<p role="status">@message</p>
@code {
    private IReadOnlyList<RessourceDev> items = Array.Empty<RessourceDev>();
    private string message = "";
    protected override void OnInitialized() => Reload();
    private void Reload() => items = Resources.List();
    private void Ajouter()
    {
        var resultat = Resources.Add("Blazor avancé", "Blazor", 40);
        message = resultat.Message;
        if (resultat.Success) Reload();
    }
}
```

## Pourquoi cela fonctionne

La page ne connaît plus la mécanique interne de stockage, seulement les opérations proposées par le service.

## Vérification personnelle

- La grille présente les ressources du service.
- Le changement s’affiche sans rechargement global.
- La page ne contient plus de `List<RessourceDev>` faisant office de dépôt.

**Test complémentaire :** Répéter l’action Ajouter puis rafraîchir le navigateur : comprendre pourquoi une mémoire scoped n’est pas une base persistante.

---

[[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.05 - Refactoriser le catalogue Radzen|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

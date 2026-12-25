---
type: cours
parcours: blazor
partie: 3
chapitre: 14
lot: 5
tags: [blazor, cours, lot-05]
---
# Chapitre 14 — Créer des interfaces avancées avec Radzen

> **Compétence visée :** DataGrid, Dialog et Notifications. Pré-requis : Blazor Web App .NET 10, projet `BlazorLab` issu du lot 04, composants interactifs côté serveur et projet Quote Builder terminé ou compris.

**Méthode :** reproduis les exemples sur une branche Git, puis effectue les six TP de manière progressive. Les corrections se lisent après une tentative. Conserve les traces des essais réellement effectués.

## 1. Afficher des données avec `RadzenDataGrid`

La grille présente des objets typés. Pour l'instant, la source est une liste C# **en mémoire** ; les données SQL et les API viendront dans les chapitres 16 à 18. On utilisera un petit catalogue pour prolonger CarnetDev sans confondre UI et persistance.

Crée un modèle dans `Models/RessourceDev.cs` :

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

Page `Components/Pages/Catalogue.razor` :

```razor
@page "/catalogue"
@rendermode InteractiveServer
@using BlazorLab.Models

<h1>Mes ressources</h1>
<RadzenDataGrid TItem="RessourceDev" Data="@ressources"
                AllowPaging="true" PageSize="3"
                AllowSorting="true" AllowFiltering="true">
    <Columns>
        <RadzenDataGridColumn TItem="RessourceDev" Property="Titre" Title="Titre" />
        <RadzenDataGridColumn TItem="RessourceDev" Property="Categorie" Title="Catégorie" />
        <RadzenDataGridColumn TItem="RessourceDev" Property="DureeMinutes" Title="Minutes" />
    </Columns>
</RadzenDataGrid>

@code {
    private readonly List<RessourceDev> ressources = new()
    {
        new() { Id=1, Titre="Razor", Categorie="Blazor", DureeMinutes=25 },
        new() { Id=2, Titre="DI", Categorie="C#", DureeMinutes=35 },
        new() { Id=3, Titre="EditForm", Categorie="Blazor", DureeMinutes=45 },
        new() { Id=4, Titre="Layouts", Categorie="Blazor", DureeMinutes=20 }
    };
}
```

`TItem` lie chaque colonne au type réel. `Property` utilise le **nom de propriété C#**, pas un libellé traduit. `Data` provient ici de la mémoire : le tri, la pagination et le filtre s'appliquent localement. Sur de grands volumes, on apprendra le chargement serveur plutôt que d'envoyer toutes les lignes au navigateur.

## 2. Tri, filtre, pagination et état vide

- `AllowSorting="true"` active le tri des colonnes.
- `AllowFiltering="true"` affiche les filtres.
- `AllowPaging="true"` et `PageSize="3"` permettent de répartir les entrées sur plusieurs pages.
- La grille doit rester lisible lorsqu'il n'existe aucune ligne. Vérifie aussi les valeurs longues, les accents et l'absence de correspondance après filtrage.

Ne présente pas une pagination locale comme une pagination SQL. Elle ne remplace pas une stratégie d'accès aux données lorsque la liste devient grande.

## 3. Dialogues de confirmation

Les dialogues doivent être demandés via `DialogService` et affichés dans l'hôte `RadzenComponents` du layout (chapitre 13). Exemple sur une page interactive :

```razor
@inject DialogService DialogService
<RadzenButton Text="Vider le catalogue" Click="@Demander" />
@code {
    private async Task Demander()
    {
        bool? confirme = await DialogService.Confirm(
            "Supprimer les ressources en mémoire ?", "Confirmation");
        if (confirme == true)
        {
            // La modification ne doit avoir lieu qu'ici.
        }
    }
}
```

Le résultat peut être `true`, `false` **ou `null`** lorsque la fenêtre est fermée. Évite d'exécuter une action destructive sur toute valeur différente de `false`. Cette étape restera une simulation en mémoire.

## 4. Notifications et retour utilisateur

`NotificationService` permet d'informer après une action effectivement réalisée. Exemple :

```razor
@inject NotificationService Notifications
<RadzenButton Text="Ajouter un exemple" Click="@Ajouter" />
@code {
    private void Ajouter()
    {
        // ... ajout réel dans la liste ici ...
        Notifications.Notify(new NotificationMessage
        {
            Severity = NotificationSeverity.Success,
            Summary = "Ajout effectué",
            Detail = "Une ressource a été ajoutée à la liste.",
            Duration = 3500
        });
    }
}
```

Un toast ne remplace pas une mise à jour de l'état de l'interface. Prévois également des retours permanents accessibles (message en page avec `role="status"` si nécessaire) et évite de divulguer des détails d'exception aux utilisateurs.

## 5. Architecture des composants

`RadzenDataGrid` ne doit pas décider des règles métier : une colonne peut afficher un bouton, mais la méthode correspondante vérifiera les conditions avant de modifier des données. Au chapitre 15, nous déplacerons la logique hors de la page Razor.

**Tests à exécuter :** tri croissant/décroissant, filtre sans résultat, passage à la page 2, annulation d'un dialogue, confirmation, notification après succès, clavier et petite largeur d'écran.

Références : https://blazor.radzen.com/datagrid et https://blazor.radzen.com/docs/api/Radzen.DialogService .

## Les six ateliers du chapitre

- [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.01 - Afficher un catalogue avec DataGrid|TP 14.01 — Afficher un catalogue avec DataGrid]]
- [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.02 - Activer le tri et la pagination|TP 14.02 — Activer le tri et la pagination]]
- [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.03 - Filtrer et gerer les listes vides|TP 14.03 — Filtrer et gerer les listes vides]]
- [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.04 - Ajouter une selection explicite|TP 14.04 — Ajouter une selection explicite]]
- [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.05 - Confirmer une suppression en memoire|TP 14.05 — Confirmer une suppression en memoire]]
- [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.06 - Notifier et livrer le catalogue|TP 14.06 — Notifier et livrer le catalogue]]

## Validation du chapitre

- [ ] Je peux expliquer **pourquoi** la solution fonctionne et citer un cas où elle échoue.
- [ ] J'ai réalisé les six ateliers et contrôlé le résultat dans un navigateur.
- [ ] J'ai lancé `dotnet build` sur mon application après intégration.
- [ ] Je n'ai pas coché les TP non essayés, même si j'ai lu les corrigés.

---

[[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/00 - Cours|← Précédent]] · [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/00 - Cours|Suivant →]] · [[01 - Tableau de bord|Suivi central]] · [[00 - Accueil|Accueil]]

---
type: cours
parcours: blazor
partie: 3
chapitre: 15
lot: 5
tags: [blazor, cours, lot-05]
---
# Chapitre 15 — Organiser le code avec les services

> **Compétence visée :** Séparer UI, règles métier et accès aux données. Pré-requis : Blazor Web App .NET 10, projet `BlazorLab` issu du lot 04, composants interactifs côté serveur et projet Quote Builder terminé ou compris.

**Méthode :** reproduis les exemples sur une branche Git, puis effectue les six TP de manière progressive. Les corrections se lisent après une tentative. Conserve les traces des essais réellement effectués.

## 1. La frontière entre interface et métier

Un composant Razor affiche les données et transmet les intentions de l'utilisateur. Il ne devrait pas contenir simultanément la validation métier, le calcul, la consultation et la mise à jour de toutes les données. Une séparation simple suffit pour CarnetDev :

```text
Page Catalogue.razor (présentation)
        ↓ IResourceService
ResourceService (règles métier)
        ↓ IResourceRepository
InMemoryResourceRepository (stockage temporaire)
        ↓
Liste de RessourceDev
```

**À ce stade :** aucune base SQL. Le chapitre 17 utilisera EF Core ; notre interface de dépôt prépare ce remplacement sans enseigner prématurément un ORM. Il ne s'agit pas d'un prétexte pour créer une Clean Architecture géante : trois responsabilités concrètes suffisent.

## 2. Contrats, modèles et implémentation

Crée `Models/RessourceDev.cs` (déjà commencé au chapitre 14), puis les contrats :

```csharp
// Services/IResourceRepository.cs
using BlazorLab.Models;
namespace BlazorLab.Services;
public interface IResourceRepository
{
    IReadOnlyList<RessourceDev> GetAll();
    bool Add(RessourceDev item);
    bool Remove(int id);
}
```

```csharp
// Services/IResourceService.cs
using BlazorLab.Models;
namespace BlazorLab.Services;
public interface IResourceService
{
    IReadOnlyList<RessourceDev> List();
    (bool Success, string Message) Add(string titre, string categorie, int dureeMinutes);
    bool Delete(int id);
}
```

Pourquoi deux interfaces ? Le dépôt porte le **comment stocker**, le service porte le **droit de stocker** et les validations. L'interface de dépôt ne connaît pas Radzen.

## 3. Dépôt en mémoire

```csharp
using BlazorLab.Models;
namespace BlazorLab.Services;
public sealed class InMemoryResourceRepository : IResourceRepository
{
    private readonly List<RessourceDev> _items = new()
    {
        new() { Id=1, Titre="Razor", Categorie="Blazor", DureeMinutes=25 },
        new() { Id=2, Titre="DI", Categorie="C#", DureeMinutes=35 }
    };

    public IReadOnlyList<RessourceDev> GetAll() => _items.ToList();
    public bool Add(RessourceDev item)
    {
        if (_items.Any(x => x.Id == item.Id)) return false;
        _items.Add(item);
        return true;
    }
    public bool Remove(int id) => _items.RemoveAll(x => x.Id == id) > 0;
}
```

Le dépôt copie sa liste lors de `GetAll` ; cela évite de donner directement la collection interne à une page. Il reste une implémentation pédagogique, pas une solution de concurrence ou de stockage durable.

## 4. Règles métier dans le service

```csharp
using BlazorLab.Models;
namespace BlazorLab.Services;
public sealed class ResourceService(IResourceRepository repository)
    : IResourceService
{
    public IReadOnlyList<RessourceDev> List() => repository.GetAll();

    public (bool Success, string Message) Add(
        string titre, string categorie, int dureeMinutes)
    {
        if (string.IsNullOrWhiteSpace(titre))
            return (false, "Le titre est obligatoire.");
        if (dureeMinutes is < 1 or > 600)
            return (false, "Durée comprise entre 1 et 600 minutes.");
        var nextId = repository.GetAll().Select(x => x.Id).DefaultIfEmpty(0).Max() + 1;
        var ok = repository.Add(new RessourceDev
        {
            Id = nextId,
            Titre = titre.Trim(),
            Categorie = categorie.Trim(),
            DureeMinutes = dureeMinutes
        });
        return ok ? (true, "Ressource ajoutée.") : (false, "Identifiant déjà utilisé.");
    }

    public bool Delete(int id) => repository.Remove(id);
}
```

La génération d'identifiant `Max + 1` est acceptable **uniquement dans ce mini-dépôt mono-session**, pas pour une base multiutilisateur : l'ID SQL prendra le relais lors du prochain lot.

## 5. Injection et durée de vie des services

Dans `Program.cs`, avant `builder.Build()` :

```csharp
builder.Services.AddScoped<IResourceRepository, InMemoryResourceRepository>();
builder.Services.AddScoped<IResourceService, ResourceService>();
```

Sur **Blazor Interactive Server**, un service `Scoped` vit généralement aussi longtemps que le circuit de l'utilisateur ; il **ne correspond pas** à une ligne SQL, ni à une session authentifiée persistante. Un rechargement complet peut créer un autre circuit et réinitialiser ce dépôt. Un `Singleton` partagerait notre liste entre tous les utilisateurs du serveur, ce qui serait inadapté pour des données personnelles.

Pour un service purement stateless, `Transient` peut être envisagé ; nous utilisons ici `Scoped` pour garder cohérents les services et le dépôt dans un même circuit.

## 6. Une page qui orchestre sans posséder le stockage

Dans `Catalogue.razor`, remplace la création de listes par un service injecté :

```razor
@inject BlazorLab.Services.IResourceService Resources
<RadzenDataGrid TItem="RessourceDev" Data="@items">
    <Columns>
        <RadzenDataGridColumn TItem="RessourceDev" Property="Titre" Title="Titre" />
        <RadzenDataGridColumn TItem="RessourceDev" Property="DureeMinutes" Title="Durée" />
    </Columns>
</RadzenDataGrid>
@code {
    private IReadOnlyList<RessourceDev> items = Array.Empty<RessourceDev>();
    protected override void OnInitialized() => Reload();
    private void Reload() => items = Resources.List();
}
```

L'UI peut afficher un bouton Ajouter ou Supprimer, mais elle appelle `Resources.Add` / `Resources.Delete` puis `Reload` et ne duplique pas les validations du service. Nous garderons les dialogs et notifications appris au chapitre 14 comme **feedback UI**, pas comme logique métier.

**À tester :** titre vide, durée nulle, durée 601, valeur correcte et rechargement du navigateur. Documentation DI : https://learn.microsoft.com/aspnet/core/blazor/fundamentals/dependency-injection .

## Les six ateliers du chapitre

- [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.01 - Creer le modele et le contrat de depot|TP 15.01 — Creer le modele et le contrat de depot]]
- [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.02 - Implementer un depot en memoire|TP 15.02 — Implementer un depot en memoire]]
- [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.03 - Enregistrer les dependances|TP 15.03 — Enregistrer les dependances]]
- [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.04 - Creer un service et valider les entrees|TP 15.04 — Creer un service et valider les entrees]]
- [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.05 - Refactoriser le catalogue Radzen|TP 15.05 — Refactoriser le catalogue Radzen]]
- [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.06 - Verifier les regles et livrer CarnetDev V6|TP 15.06 — Verifier les regles et livrer CarnetDev V6]]

## Validation du chapitre

- [ ] Je peux expliquer **pourquoi** la solution fonctionne et citer un cas où elle échoue.
- [ ] J'ai réalisé les six ateliers et contrôlé le résultat dans un navigateur.
- [ ] J'ai lancé `dotnet build` sur mon application après intégration.
- [ ] Je n'ai pas coché les TP non essayés, même si j'ai lu les corrigés.

---

[[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/00 - Cours|← Précédent]] · [[02 - Programme|Suivant →]] · [[01 - Tableau de bord|Suivi central]] · [[00 - Accueil|Accueil]]

---
type: corrige
parcours: blazor
chapitre: 15
partie: 3
lot: 5
atelier: 4
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 15.04 : Creer un service et valider les entrees

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

Contrat :
```csharp
using BlazorLab.Models;
namespace BlazorLab.Services;
public interface IResourceService
{
    IReadOnlyList<RessourceDev> List();
    (bool Success, string Message) Add(string titre, string categorie, int dureeMinutes);
    bool Delete(int id);
}
```

Implémentation (voir `90 - Ressources/Fichiers-exemples/Lot-05/Services/ResourceService.cs`) :
```csharp
public (bool Success, string Message) Add(string titre, string categorie, int dureeMinutes)
{
    if (string.IsNullOrWhiteSpace(titre)) return (false, "Titre obligatoire.");
    if (dureeMinutes < 1 || dureeMinutes > 600) return (false, "Durée invalide.");
    int id = repository.GetAll().Select(x => x.Id).DefaultIfEmpty(0).Max() + 1;
    bool ok = repository.Add(new RessourceDev
    {
        Id=id, Titre=titre.Trim(), Categorie=categorie.Trim(), DureeMinutes=dureeMinutes
    });
    return ok ? (true, "Ajout réussi.") : (false, "Identifiant en conflit.");
}
```

Compléter dans la classe `ResourceService` le constructeur, `List()` et `Delete()` détaillés dans le cours. Ajouter :
```csharp
builder.Services.AddScoped<IResourceService, ResourceService>();
```

## Pourquoi cela fonctionne

Les règles métier sont indépendantes de la grille et réutilisables depuis une autre UI.

## Vérification personnelle

- Titre vide refusé.
- Durées 0 et 601 refusées.
- Titre correct et durée 30 acceptés.

**Test complémentaire :** Tester les chaînes blanches (`"   "`) et vérifier qu’elles sont refusées.

---

[[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.04 - Creer un service et valider les entrees|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

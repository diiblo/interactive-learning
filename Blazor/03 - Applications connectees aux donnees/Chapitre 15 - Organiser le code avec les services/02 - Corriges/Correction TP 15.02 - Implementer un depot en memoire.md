---
type: corrige
parcours: blazor
chapitre: 15
partie: 3
lot: 5
atelier: 2
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 15.02 : Implementer un depot en memoire

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

`Services/InMemoryResourceRepository.cs` :
```csharp
using BlazorLab.Models;
namespace BlazorLab.Services;
public sealed class InMemoryResourceRepository : IResourceRepository
{
    private readonly List<RessourceDev> items = new()
    {
        new() { Id=1, Titre="Razor", Categorie="Blazor", DureeMinutes=25 },
        new() { Id=2, Titre="DI", Categorie="C#", DureeMinutes=35 }
    };
    public IReadOnlyList<RessourceDev> GetAll() => items.ToList();
    public bool Add(RessourceDev item)
    {
        if (items.Any(x => x.Id == item.Id)) return false;
        items.Add(item); return true;
    }
    public bool Remove(int id) => items.RemoveAll(x => x.Id == id) > 0;
}
```

## Pourquoi cela fonctionne

Le dépôt ne met en œuvre que le stockage, pas la validation du métier.

## Vérification personnelle

- Deux entrées au démarrage.
- Un identifiant déjà présent est refusé.
- La suppression d’un ID inexistant renvoie `false`.

**Test complémentaire :** Modifier un champ d’une entité retournée : les références d’objets sont encore partagées ; expliquer pourquoi une copie profonde serait nécessaire pour isoler entièrement les mutations.

---

[[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.02 - Implementer un depot en memoire|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

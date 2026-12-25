---
type: corrige
parcours: blazor
chapitre: 15
partie: 3
lot: 5
atelier: 3
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 15.03 : Enregistrer les dependances

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

`Program.cs` :
```csharp
builder.Services.AddScoped<IResourceRepository, InMemoryResourceRepository>();
```
Page de diagnostic :
```razor
@page "/test-repository"
@rendermode InteractiveServer
@inject BlazorLab.Services.IResourceRepository Repository
<p>Entrées : @Repository.GetAll().Count</p>
```

Les imports du contrat sont nécessaires dans `Program.cs` :
```csharp
using BlazorLab.Services;
```

## Pourquoi cela fonctionne

La DI construit l’implémentation demandée par l’interface au bon scope.

## Vérification personnelle

- Injection réussie dans une page interactive.
- La liste possède deux éléments.
- Aucun `new InMemoryResourceRepository()` dans la page.

**Test complémentaire :** Retirer temporairement `AddScoped` et observer le message d’erreur de résolution de dépendance.

---

[[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.03 - Enregistrer les dependances|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

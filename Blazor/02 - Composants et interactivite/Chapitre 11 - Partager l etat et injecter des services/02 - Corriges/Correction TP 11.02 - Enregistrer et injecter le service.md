---
type: corrige
parcours: blazor
chapitre: 11
partie: 2
atelier: 2
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 11.02 : Enregistrer et injecter le service

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

Dans `Program.cs` :
```csharp
builder.Services.AddScoped<BlazorLab.Services.FavorisService>();
```
Dans `Favoris.razor` :
```razor
@page "/favoris"
@inject BlazorLab.Services.FavorisService Favoris
<button @onclick="() => Favoris.Ajouter("Blazor")">Ajouter Blazor</button>
@foreach (var titre in Favoris.Titres) { <p>@titre</p> }
```

## Explication

Le conteneur crée le service lorsqu’un composant en a besoin et le conserve selon sa durée de vie.

## Cas de vérification

- Le service est résolu sans exception.
- Le clic modifie l’affichage.

**Attention :** Le service doit être enregistré avant `builder.Build()` et correspondre à la bonne namespace.

---

[[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.02 - Enregistrer et injecter le service|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

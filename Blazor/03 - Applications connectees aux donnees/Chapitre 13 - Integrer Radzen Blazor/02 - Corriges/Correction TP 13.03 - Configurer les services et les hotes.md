---
type: corrige
parcours: blazor
chapitre: 13
partie: 3
lot: 5
atelier: 3
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 13.03 : Configurer les services et les hotes

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

`Program.cs` (avant `var app = builder.Build();`) :
```csharp
builder.Services.AddRadzenComponents();
```

`Components/Layout/MainLayout.razor` :
```razor
@inherits LayoutComponentBase
<RadzenComponents @rendermode="InteractiveServer" />
@Body
```

Ne remplace pas aveuglément le layout complet : insère l'hôte dans le layout existant et conserve son HTML.

## Pourquoi cela fonctionne

`AddRadzenComponents` enregistre les services et `<RadzenComponents>` fournit les hôtes d’affichage nécessaires.

## Vérification personnelle

- Un seul hôte Radzen est présent.
- L’application démarre sans erreur de DI.
- Le mode interactif de l’hôte correspond au projet.

**Test complémentaire :** Supprimer temporairement l’hôte et observer le problème d’affichage sans effacer les services DI.

---

[[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.03 - Configurer les services et les hotes|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

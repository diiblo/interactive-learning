# Quote Builder — Fichiers de référence

Ce répertoire contient une **implémentation pédagogique à intégrer dans `BlazorLab`**, et non un projet `.csproj` autonome. Les prérequis sont les lots 01–04, un projet Blazor Web App .NET 10 et **Interactive Server global**.

1. Copier les fichiers de `Models/` dans `BlazorLab/Models/`.
2. Copier `Services/DevisService.cs` dans `BlazorLab/Services/`.
3. Dans `Program.cs`, avant `builder.Build()`, enregistrer le service :

```csharp
builder.Services.AddScoped<BlazorLab.Services.DevisService>();
```

4. Copier `Pages/Devis.razor` dans `BlazorLab/Components/Pages/` et ajouter `<NavLink href="/devis">Devis</NavLink>` à `NavMenu.razor`.
5. Exécuter `dotnet build` puis `dotnet watch run`. Ouvrir `/devis`.
6. Reproduire les scénarios de [[80 - Projets/Projet 01 - Quote Builder/03 - Recette du projet|recette]].

**Règles explicites :** prix fictifs de 90, 40 et 150 € HT ; remise de 0 à 30 % ; TVA fictive de 20 % calculée **après** la remise ; arrondi au centime (`MidpointRounding.AwayFromZero`). Aucun stockage et aucune valeur contractuelle.

Ces fichiers **n'ont pas été compilés dans notre environnement** faute de SDK .NET. Les résultats de test mentionnés sont des attentes mathématiques, pas des résultats observés dans Visual Studio.

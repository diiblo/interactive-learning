# Lot 05 — exemples de code

Ces fichiers sont des **extraits à copier dans un projet Blazor Web App .NET 10**, pas une solution compilée complète. Le projet doit déjà exister (`BlazorLab`, créé au lot 01). Adapte les namespaces si le nom du projet diffère.

## Ordre de mise en place

1. Installer Radzen.Blazor dans `BlazorLab.csproj`.
2. Appliquer `Program-ajouts.txt`, `Imports-ajouts.razor.txt`, `App-ajouts.razor.txt` et `MainLayout-ajouts.razor.txt` **aux fichiers existants** (ne pas les remplacer complètement).
3. Ajouter `Models/RessourceDev.cs` et `Pages/RadzenDemo.razor`, puis `Pages/CatalogueRadzen.razor` (chapitres 13 et 14).
4. Ajouter `Services/*.cs`, puis `Pages/CatalogueService.razor` (chapitre 15).
5. Tester avec `dotnet build` et `dotnet run`.

**Attention :** `CatalogueRadzen.razor` et `CatalogueService.razor` utilisent des routes différentes pour pouvoir comparer les deux étapes. Les fichiers sont illustratifs et ne contiennent pas l'intégralité du modèle d'application généré par `dotnet new blazor`.

[[90 - Ressources/15 - Recette CarnetDev V5|Recette de contrôle]] · [[90 - Ressources/14 - Sources officielles - Lot 05|Références]]

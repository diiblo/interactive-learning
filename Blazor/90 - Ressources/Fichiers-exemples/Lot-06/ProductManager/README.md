# Code de référence — Product Manager

Ce dossier contient **des fichiers à intégrer** dans un projet Blazor Web App .NET 10 existant, pas un deuxième projet à ajouter au coffre Obsidian.

## Installer

1. `dotnet new blazor -n BlazorLab -f net10.0 --interactivity Server` (si tu ne reprends pas ton projet CarnetDev).
2. Depuis le dossier `BlazorLab` : `dotnet add package Microsoft.EntityFrameworkCore.SqlServer --version 10.*` puis `dotnet add package Microsoft.EntityFrameworkCore.Design --version 10.*`.
3. Copie le dossier `ProductManager` (hors ce README) **en respectant ses sous-répertoires** :
   - `Models/*.cs` vers `Models/`
   - `Data/*.cs` vers `Data/`
   - `Services/*.cs` vers `Services/`
   - `Components/Pages/Produits.razor` vers `Components/Pages/`.
4. Dans `Program.cs`, colle les instructions de `Program-ajouts.txt` **avant `builder.Build()`**. Ajoute `using BlazorLab.Data; using BlazorLab.Services; using Microsoft.EntityFrameworkCore;` au début. Ne double-enregistre pas les services existants.
5. Complète `appsettings.Development.json` avec `ConnectionStrings:ProductDb` depuis `appsettings.Development.exemple.json`. Conserve les autres clés existantes. **Exemple LocalDB Windows seulement**.
6. Exécute `dotnet build`, puis `dotnet ef migrations add InitialProductManager` et `dotnet ef database update`.
7. `dotnet run`, puis `/produits`.

Si ton projet ne s'appelle pas `BlazorLab`, adapte les namespaces. N’ajoute pas un second `App.razor` ni un second `Program.cs`. Le projet reprend le mode **Interactive Server** déjà prévu.

**Limites :** démonstration pédagogique (sans authentification ni gestion de concurrence en édition) réservée au poste de développement. Pas d'utilisation avec une base de production ou une exposition publique sans les chapitres de sécurité.

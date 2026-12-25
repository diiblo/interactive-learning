# Prérequis et installation

**Système :** Windows recommandé si tu utilises Visual Studio ; terminal `dotnet` également disponible sur macOS et Linux via le SDK approprié.

1. Installe le SDK **.NET 10** depuis https://dotnet.microsoft.com/download/dotnet/10.0.
2. Installe Visual Studio (charge **Développement ASP.NET et web**) ou VS Code (extension **C# Dev Kit**).
3. Installe Git si tu souhaites versionner le laboratoire.
4. Vérifie : `dotnet --version`, puis `dotnet new list blazor`.
5. Crée le laboratoire **une seule fois** :

```powershell
dotnet new blazor -n BlazorLab -o BlazorLab -f net10.0 -int Server -au None --all-interactive
cd BlazorLab
dotnet build
dotnet watch run
```

Ne supprime pas la structure générée. En particulier, les exemples `*.razor` de cette formation sont des **fichiers à ajouter/modifier** dans ce projet, pas un modèle complet à exécuter en l'état.

[[00 - Accueil|Accueil]]

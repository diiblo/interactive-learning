# Commandes essentielles du lot 01

```powershell
# Versions installées / active
dotnet --info
dotnet --list-sdks
dotnet --version

# Modèles
dotnet new list blazor
dotnet new blazor --help

# Projet unique — commande à exécuter une seule fois dans le dossier parent
dotnet new blazor -n BlazorLab -o BlazorLab -f net10.0 -int Server -au None --all-interactive

# Dans BlazorLab
cd BlazorLab
dotnet restore
dotnet build
dotnet run
# Ctrl+C pour arrêter

dotnet watch run

# Certificat de développement local (si demandé)
dotnet dev-certs https --trust

# Historique local (si Git installé)
git init
git status
git add .
git commit -m "chore: initialiser le laboratoire Blazor"
```

Attention : `dotnet watch run` occupe ton terminal jusqu'à `Ctrl+C`. Les ports locaux sont indiqués dans la console, ils ne doivent pas être copiés depuis les captures du cours.

# Exemple de CI GitHub Actions

Copier `ci.yml` dans `.github/workflows/ci.yml` à la racine du dépôt GitHub. Les trois commandes dotnet supposent une solution décelable depuis le répertoire racine, et des tests ne nécessitant ni accès à une base non disponible sur le runner ni secret de production.

- Commencer par `dotnet restore`, `dotnet build -c Release`, `dotnet test -c Release` sur le poste.
- Si la solution possède plusieurs projets, spécifier explicitement `.sln` / `.slnx` ou le chemin du projet de tests.
- Ne pas activer de déploiement automatique avant que la CI et les permissions d'environnement soient comprises.
- Pour la production Azure, utiliser des identités fédérées OIDC et la validation des environnements ; le fichier proposé **ne publie rien**.

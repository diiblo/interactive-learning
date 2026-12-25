# Fichiers de référence — Lot 08

**Important :** ces fichiers sont des exemples pédagogiques. Ils sont faits pour être copiés **dans des projets .NET générés à part** (ils ne constituent pas un projet compilable autonome dans le coffre Obsidian).

- `Identity/AdminTemps.razor`, `Program-ajouts.txt` : après le chapitre 21, modifier **la configuration existante** d'`IdentityLab` ; ne pas dupliquer l'authentification.
- `Errors/` : exemple de `ErrorBoundary` et d'exception de test (développement uniquement).
- `Files/PrivateFileStorage.cs` et `Files/UploadNotes.razor` : téléversement de textes limités à 1 Mio, stockage privé local, sans téléchargement public.
- `JS/FocusDemo.razor` et `JS/wwwroot/js/browserTools.js` : module JS, import après rendu, libération des ressources.
- `TimeFlow/` : solution de référence pédagogique du Projet 03, à intégrer à `IdentityLab`.

### Mise en place de TimeFlow

1. Créer `IdentityLab` comme au chapitre 21 avec `-au Individual -int Server`, activer son authentification et la base générée.
2. Installer EF Core SQLite et EF Core Design 10.
3. Copier `TimeFlow/Models`, `Data`, `Services` sous `IdentityLab/TimeFlow/`, et la page `Components/Pages/TimeFlow.razor` sous `Components/Pages/`.
4. Fusionner les lignes `TimeFlow/Program-ajouts.txt` dans l'`Program.cs` généré ; **pas de second Program.cs**.
5. Migrer **uniquement** `TimeFlowDbContext` (nom explicite dans les commandes), pas le contexte Identity.
6. `dotnet build`, `dotnet run`, puis essais sous deux comptes avec `/timeflow`.

Les namespaces supposent le projet `IdentityLab` et devront être adaptés s'il porte un autre nom. Le code propose un parcours minimal (ajout/liste/suppression). Avant tout déploiement, ajouter : tests automatisés, suivi de toutes les modifications, autorisation détaillée des fichiers, migration contrôlée et politiques de rétention.

[[80 - Projets/Projet 03 - TimeFlow/00 - Présentation|Projet 03]] · [[90 - Ressources/23 - Recette lot 08 et TimeFlow.md|Recette]]

# Exemple bUnit — lot 09

Ces extraits sont destinés à être **copiés dans la solution de test** de `BlazorLab`. Ils ne sont pas un projet autonome avec toutes les dépendances déjà installées.

1. Créer le projet : `dotnet new install bunit.template` ; `dotnet new bunit --framework xunit -o BlazorLab.Tests`.
2. Ajouter le projet à la solution et référencer le projet BlazorLab.
3. Aligner le framework sur net10.0 et utiliser la version de bUnit installée avec ce projet.
4. Placer les `.razor` sous `BlazorLab/Components/Shared/` et les `.cs` sous `BlazorLab.Tests/` ; adapter les namespaces.
5. Lancer `dotnet test` ; observer un échec volontaire (assertion modifiée), puis rétablir.

**Limite :** un test bUnit du lien Administration ne valide pas la protection du endpoint serveur. Ajouter un test d'intégration HTTP.

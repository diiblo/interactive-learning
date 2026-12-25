---
type: corrige
parcours: blazor
projet: 3
lot: 8
---
# Projet 03 — Corrigé et architecture de référence

## Architecture

```text
IdentityLab/  (.NET 10 Blazor Web App Interactive Server + Identity généré)
├── Components/Account/               (généré par le modèle)
├── Components/Pages/TimeFlow.razor    (interface)
├── TimeFlow/Models/TimeProject.cs     (entité)
├── TimeFlow/Models/TimeEntry.cs       (entité)
├── TimeFlow/Data/TimeFlowDbContext.cs (contexte EF métier)
├── TimeFlow/Services/TimeFlowService.cs (contrôle OwnerId)
└── Program.cs                         (identité existante + services TimeFlow)
```

Le code est dans [[90 - Ressources/Fichiers-exemples/Lot-08/README|les fichiers d'exemples Lot 08]], dossier `TimeFlow`. Il **ne remplace pas** les composants Identity générés. Le modèle `IdentityLab` et la migration métier sont à créer sur le poste de l'apprenant.

## Logique métier essentielle

`TimeFlowService` obtient le compte via `AuthenticationStateProvider`, crée un `DbContext` neuf par opération grâce à `IDbContextFactory`, filtre les projets par `OwnerId`, et refuse une saisie sur un projet étranger. Le total de minutes est calculé sur les enregistrements visibles de l'utilisateur.

**Important :** les contrôles de propriétaire sont effectués à la lecture, à l'ajout et à la suppression. Étendre cette même règle à **toute fonction future** d'édition, export et téléchargement ; ne jamais exposer une recherche arbitraire d'ID non filtrée.

## Commandes de départ

```powershell
dotnet new blazor -n IdentityLab -f net10.0 -au Individual -int Server
cd IdentityLab
dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 10.*
dotnet add package Microsoft.EntityFrameworkCore.Design --version 10.*
# Copier les fichiers exemples, fusionner Program-ajouts.txt, puis :
dotnet ef migrations add InitialTimeFlow --context TimeFlowDbContext
dotnet ef database update --context TimeFlowDbContext
dotnet build
dotnet run
```

Si `dotnet ef` n'existe pas sur ton poste, installer l'outil `dotnet-ef` correspondant au SDK. Vérifie `dotnet new blazor --help` pour les options exactes de ton installation.

## Ajouter les statistiques hebdomadaires (à réaliser)

La page de référence calcule la semaine courante (lundi-dimanche) et totalise les minutes par projet **sur les seules saisies du compte connecté**. Vérifie les semaines vides et le passage dimanche/lundi. Pour de gros volumes, déplace les agrégations côté SQL au lieu de charger l'historique entier.

## Confirmation de suppression (à réaliser)

La page de référence utilise `pendingDeleteId` pour confirmer/annuler avant la suppression. L'ID est **de nouveau vérifié côté service** : la confirmation UI n'est pas un mécanisme d'autorisation.

## Différences avec une application déployable

Les exemples donnent les opérations fondamentales et une confirmation de suppression, mais ne comprennent pas de service de fichiers TimeFlow complet avec base de métadonnées, de tests automatiques ni de gestion des conflits d'édition. **Il reste à les implémenter** pour satisfaire tous les critères du cahier des charges. Ne présente pas la solution de référence comme un projet déjà testé ou prêt pour la production.

[[80 - Projets/Projet 03 - TimeFlow/01 - Cahier de recette|Recette]] · [[80 - Projets/Projet 03 - TimeFlow/03 - Auto-évaluation|Auto-évaluation]] · [[01 - Tableau de bord|Suivi]]

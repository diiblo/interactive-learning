# Lot 04 — Fichiers exemples du parcours Blazor

**Ce dossier contient des solutions pédagogiques partielles**, pas un projet `.csproj` autonome. Elles s'intègrent dans le projet `BlazorLab` créé au chapitre 02. Continue **CarnetDev V3** au lieu de créer un projet par chapitre.

| Fichier | Destination dans le projet |
|---|---|
| `ChargementAvance.razor` | `Components/Pages/` |
| `Favoris.razor` et `ResumeFavoris.razor` | `Components/Pages/` |
| `FavorisService.cs` | `Services/` |
| `ProfilContact.cs` | `Models/` |
| `Profil.razor` | `Components/Pages/` |
| `Program-ajouts.txt` | Lignes à intégrer dans `Program.cs` existant |
| `NavMenu-ajouts.razor.txt` | Liens à fusionner dans `NavMenu.razor` |
| `QuoteBuilder/` | Référence du Projet 01 — voir son README |

## Contrôles minimum

1. `dotnet build` et `dotnet watch run` dans le projet.
2. `/chargement-avance` : chargement, échec, relance et départ pendant attente.
3. `/favoris` et `/resume-favoris` : partage via `Scoped`, comportement de F5.
4. `/profil` : soumissions valides et invalides.
5. `/devis` : recette complète du projet après chapitre 12.

**Configuration :** .NET 10, Interactive Server global. Le prérendu peut entraîner une double initialisation ; le code est volontairement non persistant. **Aucun de ces fichiers n'a été exécuté ici faute de SDK .NET local.**

# Références du lot 03 — CarnetDev V3

**Ces fichiers sont des exemples de correction, pas un projet .NET autonome.** Ils sont à intégrer progressivement dans le projet `BlazorLab` créé au chapitre 02. Ne remplace pas les fichiers des lots 01 et 02 sans réfléchir.

| Exemple | Destination dans `BlazorLab` |
|---|---|
| `Actions.razor` | `Components/Pages/Actions.razor` |
| `Saisie.razor` | `Components/Pages/Saisie.razor` |
| `Objectifs.razor` | `Components/Pages/Objectifs.razor` |
| `EnteteObjectifs.razor` | `Components/Shared/EnteteObjectifs.razor` |
| `CarteContenu.razor` + `.css` | `Components/Shared/` |
| `ObjectifLigne.razor` | `Components/Shared/ObjectifLigne.razor` |
| `SaisieObjectif.razor` | `Components/Shared/SaisieObjectif.razor` |
| `NavMenu-ajouts.razor.txt` | **Ajouter les liens** à `Components/Layout/NavMenu.razor` existant |

Prérequis : projet `BlazorLab`, .NET 10, mode **Interactive Server** configuré et fonctionnel dès les premiers lots. Les pages ici ne répètent pas `@rendermode InteractiveServer` car le modèle de formation a été créé avec l'interactivité globale. **Si une page s'affiche sans répondre**, vérifier la configuration d'interactivité plutôt que réécrire `Program.cs` à partir de ces extraits.

### Recette manuelle

1. Depuis `BlazorLab`, lancer `dotnet build` puis `dotnet watch run`.
2. Ouvrir `/actions`, vérifier clic, reset, clavier et chargement.
3. Ouvrir `/saisie`, tester texte, checkbox, nombre, sélection, limite et remise à zéro.
4. Ouvrir `/objectifs`, tester ajout vide, ajout valide, état d'une ligne et retour en arrière.
5. Vérifier les quatre routes précédentes `/`, `/a-propos`, `/parcours`, `/lecture`.

**Attention :** les fichiers de référence sont des solutions pédagogiques non compilées dans cet environnement. L'exécution réelle et les vérifications restent à faire sur ton poste.

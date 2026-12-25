# CarnetDev V2 — extraits de référence

Ce dossier donne des **fichiers de comparaison après les ateliers**. Ce n’est pas une application .NET complète : utilise le projet `BlazorLab` du lot 01. Ne copie pas ces fichiers avant d’avoir essayé toi-même.

| Source de référence | Destination dans BlazorLab |
|---|---|
| `BadgeParcours.razor` | `Components/Shared/BadgeParcours.razor` |
| `Parcours.razor` | `Components/Pages/Parcours.razor` |
| `Home.razor` | `Components/Pages/Home.razor` |
| `NavMenu.razor`, `NavMenu.razor.css` | `Components/Layout/` |
| `MainLayout.razor`, `MainLayout.razor.css` | `Components/Layout/` |
| `LectureLayout.razor`, `LectureLayout.razor.css` | `Components/Layout/` |
| `Lecture.razor` | `Components/Pages/Lecture.razor` |

**Ne remplace pas `Program.cs`, `Routes.razor` ou `App.razor`.** Le projet conserve son mode interactif Server configuré au lot 01. Le namespace utilisé dans les pages suppose le projet `BlazorLab`. Les composants du template qui ne figurent pas dans ces exemples peuvent rester en place.

Vérification attendue : `dotnet build`, puis pages `/`, `/a-propos`, `/parcours`, `/lecture`.

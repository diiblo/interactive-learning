---
type: corrige
parcours: blazor
chapitre: 15
partie: 3
lot: 5
atelier: 1
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 15.01 : Creer le modele et le contrat de depot

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

`Services/IResourceRepository.cs` :
```csharp
using BlazorLab.Models;
namespace BlazorLab.Services;
public interface IResourceRepository
{
    IReadOnlyList<RessourceDev> GetAll();
    bool Add(RessourceDev item);
    bool Remove(int id);
}
```

## Pourquoi cela fonctionne

Le contrat abstrait le moyen de stockage sans imposer une bibliothèque d’interface.

## Vérification personnelle

- Un modèle unique est utilisé.
- L’interface définit lecture, ajout et suppression.
- Aucune référence à l’UI dans le contrat.

**Test complémentaire :** Ajouter par erreur une méthode `AfficherDialog()` dans ce dépôt, puis expliquer pourquoi elle ne convient pas.

---

[[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/01 - Ateliers/TP 15.01 - Creer le modele et le contrat de depot|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

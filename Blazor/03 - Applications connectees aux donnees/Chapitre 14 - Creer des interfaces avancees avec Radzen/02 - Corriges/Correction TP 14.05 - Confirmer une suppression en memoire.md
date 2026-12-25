---
type: corrige
parcours: blazor
chapitre: 14
partie: 3
lot: 5
atelier: 5
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 14.05 : Confirmer une suppression en memoire

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

En début de `Catalogue.razor` :
```razor
@inject DialogService DialogService
```
Dans la colonne d'actions :
```razor
<RadzenButton Text="Supprimer" ButtonStyle="ButtonStyle.Danger"
              Click="@(() => SupprimerAvecConfirmation(r))" />
```
Dans `@code` :
```csharp
private async Task SupprimerAvecConfirmation(RessourceDev item)
{
    bool? ok = await DialogService.Confirm(
        $"Supprimer « {item.Titre} » ?", "Confirmation");
    if (ok != true) return;
    items.RemoveAll(x => x.Id == item.Id);
    if (selection?.Id == item.Id) selection = null;
}
```

L'hôte Radzen du chapitre 13 doit exister dans le layout.

## Pourquoi cela fonctionne

La confirmation sépare l’intention de l’effet métier et accepte explicitement le seul cas positif.

## Vérification personnelle

- Annuler conserve la ligne.
- Fermer conserve la ligne.
- Confirmer enlève une seule ligne et ajuste la sélection.

**Test complémentaire :** Quand le dialogue est fermé sans choix, la donnée ne doit pas être supprimée.

---

[[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.05 - Confirmer une suppression en memoire|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

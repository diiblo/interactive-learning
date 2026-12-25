---
type: corrige
parcours: blazor
chapitre: 14
partie: 3
lot: 5
atelier: 6
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 14.06 : Notifier et livrer le catalogue

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

Ajoute :
```razor
@inject NotificationService Notifications
```
Après la suppression réussie dans `SupprimerAvecConfirmation` :
```csharp
int supprimes = items.RemoveAll(x => x.Id == item.Id);
if (supprimes == 0) return;
selection = selection?.Id == item.Id ? null : selection;
Notifications.Notify(new NotificationMessage
{
    Severity = NotificationSeverity.Success,
    Summary = "Suppression effectuée",
    Detail = $"{item.Titre} a été retiré du catalogue.",
    Duration = 3500
});
```

**Remplace** l'ancien `items.RemoveAll` du TP 14.05 par ce bloc : ne l'exécute pas deux fois.

## Pourquoi cela fonctionne

La notification est émise après la mutation confirmée et réussie, pas avant.

## Vérification personnelle

- Pas de notification « supprimé » après annulation.
- Notification après une suppression effective.
- Aucune exception après plusieurs actions sur le tableau.

**Test complémentaire :** Appuyer sur Annuler, puis essayer de supprimer une ressource déjà supprimée : aucun faux succès.

---

[[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.06 - Notifier et livrer le catalogue|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

---
type: corrige
parcours: blazor
chapitre: 9
partie: 2
atelier: 3
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 09.03 : Faire remonter un événement typé

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<!-- ObjectifLigne.razor -->
<li>
    @Titre — @(Termine ? "Terminé" : "À faire")
    <button type="button" aria-pressed="@Termine"
            @onclick="() => OnToggle.InvokeAsync(Id)">
        @(Termine ? "Rouvrir" : "Terminer")
    </button>
</li>
@code {
    [Parameter] public int Id { get; set; }
    [Parameter] public string Titre { get; set; } = "";
    [Parameter] public bool Termine { get; set; }
    [Parameter] public EventCallback<int> OnToggle { get; set; }
}
```
Dans le parent :
```razor
<ObjectifLigne Id="1" Titre="Lire" Termine="@lectureTerminee"
              OnToggle="BasculerTest" />
@code {
    private bool lectureTerminee;
    private void BasculerTest(int id)
    {
        if (id == 1) lectureTerminee = !lectureTerminee;
    }
}
```

## Pourquoi cela fonctionne

Le test minimal isole la mécanique EventCallback. Au TP 09.04, tu remplaceras le booléen isolé par une vraie liste.

## Recette à exécuter sur ton poste

1. Le clic modifie l’état du parent.
2. Le bouton Rouvrir remet l’état précédent.
3. Le parent reçoit le type `int`.

## Erreur fréquente

Évite `async void` : si la méthode devient asynchrone, utilise `async Task`.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/01 - Ateliers/TP 09.03 - Faire remonter un événement typé|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

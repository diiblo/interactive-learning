---
type: corrige
parcours: blazor
chapitre: 9
partie: 2
atelier: 5
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 09.05 : Créer une saisie liée au parent

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<!-- SaisieObjectif.razor -->
<label for="saisie-objectif">Titre</label>
<input id="saisie-objectif" value="@Value" @oninput="ChangerAsync" />
@code {
    [Parameter] public string Value { get; set; } = "";
    [Parameter] public EventCallback<string> ValueChanged { get; set; }
    private Task ChangerAsync(ChangeEventArgs e) =>
        ValueChanged.InvokeAsync(e.Value?.ToString() ?? "");
}
```
Dans le parent :
```razor
<SaisieObjectif @bind-Value="nouveauTitre" />
<p>Prévisualisation : @nouveauTitre</p>
@code { private string nouveauTitre = ""; }
```

## Pourquoi cela fonctionne

Le parent reçoit une notification dès la saisie. Ne modifie pas le paramètre `Value` directement dans l’enfant.

## Recette à exécuter sur ton poste

1. La prévisualisation suit chaque frappe.
2. Le contenu est celui du parent.
3. La compilation n’indique pas de paramètre `ValueChanged` manquant.

## Erreur fréquente

Ne mêle pas `@bind-Value` et une attribution manuelle à `ValueChanged` sur la même instance.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/01 - Ateliers/TP 09.05 - Créer une saisie liée au parent|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

---
type: corrige
parcours: blazor
chapitre: 14
partie: 3
lot: 5
atelier: 4
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 14.04 : Ajouter une selection explicite

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

Dans `<Columns>` :
```razor
<RadzenDataGridColumn TItem="RessourceDev" Title="Action">
    <Template Context="r">
        <RadzenButton Text="Choisir" Click="@(() => Selectionner(r))" />
    </Template>
</RadzenDataGridColumn>
```
Après la grille :
```razor
<p role="status">Sélection : @(selection?.Titre ?? "Aucune")</p>
```
Dans `@code` :
```csharp
private RessourceDev? selection;
private void Selectionner(RessourceDev r) => selection = r;
```

## Pourquoi cela fonctionne

Le `Context` identifie l’élément courant du `Template` ; le callback capture cet élément.

## Vérification personnelle

- Choisir la première puis la dernière ligne modifie le résumé.
- Aucune sélection ne provoque d’exception.
- Le résumé utilise le titre de la ressource réellement cliquée.

**Test complémentaire :** Appliquer un filtre après sélection : la sélection peut rester mémorisée même si la ligne n’est plus visible.

---

[[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.04 - Ajouter une selection explicite|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

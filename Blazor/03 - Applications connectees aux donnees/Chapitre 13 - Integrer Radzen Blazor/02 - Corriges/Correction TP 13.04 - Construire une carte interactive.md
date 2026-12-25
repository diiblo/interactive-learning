---
type: corrige
parcours: blazor
chapitre: 13
partie: 3
lot: 5
atelier: 4
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 13.04 : Construire une carte interactive

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

`Components/Pages/RadzenDemo.razor` :
```razor
@page "/radzen-demo"
@rendermode InteractiveServer
<RadzenCard>
    <h1>CarnetDev — Radzen</h1>
    <RadzenButton Text="Compter" Click="@Incrementer" />
    <p role="status">@compteur clic(s)</p>
</RadzenCard>
@code {
    private int compteur;
    private void Incrementer() => compteur++;
}
```

Dans `NavMenu.razor`, un seul `NavLink` :
```razor
<NavLink href="radzen-demo">Radzen</NavLink>
```

## Pourquoi cela fonctionne

Radzen abstrait le HTML visuel tandis que Blazor gère les événements et l’état.

## Vérification personnelle

- Le bouton augmente le compteur d’une unité.
- Le menu contient un seul lien vers la démonstration.
- Le bouton est utilisable au clavier.

**Test complémentaire :** Passer la page en SSR statique : l’affichage reste visible, le bouton ne réagit plus.

---

[[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.04 - Construire une carte interactive|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

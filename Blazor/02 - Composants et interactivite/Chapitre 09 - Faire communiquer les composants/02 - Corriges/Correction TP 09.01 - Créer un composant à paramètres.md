---
type: corrige
parcours: blazor
chapitre: 9
partie: 2
atelier: 1
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 09.01 : Créer un composant à paramètres

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<!-- EnteteObjectifs.razor -->
<h2>@Titre</h2>
<p>@SousTitre</p>
@code {
    [Parameter] public string Titre { get; set; } = "Objectifs";
    [Parameter] public string SousTitre { get; set; } = "";
}
```
```razor
@page "/objectifs"
@using BlazorLab.Components.Shared
<h1>CarnetDev — Objectifs</h1>
<EnteteObjectifs Titre="Mes objectifs" SousTitre="Je progresse par la pratique" />
```
Dans `NavMenu.razor`, ajoute un `NavLink` vers `/objectifs`.

## Pourquoi cela fonctionne

Le parent fournit des données ; l’enfant les affiche. L’enfant ne doit pas transformer `Titre` en variable indépendante.

## Recette à exécuter sur ton poste

1. Le titre et le sous-titre s’affichent.
2. La modification dans le parent se répercute.
3. `/objectifs` est accessible depuis le menu.

## Erreur fréquente

La propriété publique sans `[Parameter]` n’est pas un paramètre de composant standard.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/01 - Ateliers/TP 09.01 - Créer un composant à paramètres|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

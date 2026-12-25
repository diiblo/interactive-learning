---
type: corrige
parcours: blazor
chapitre: 6
partie: 1
atelier: 5
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 06.05 : Créer le layout LectureLayout

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

```razor
@* LectureLayout.razor *@
@inherits LayoutComponentBase
<div class="lecture-layout">
    <p><a href="/">← Retour à CarnetDev</a></p>
    <main>@Body</main>
</div>
```
```razor
@* Lecture.razor *@
@page "/lecture"
@using BlazorLab.Components.Layout
@layout LectureLayout
<h1>Espace de lecture</h1>
<p>Cette page utilise un layout dédié.</p>
```

## Vérifications à effectuer

1. La route `/lecture` répond.

2. Le layout principal n’est pas dupliqué.

3. Le lien de retour fonctionne.

## Point à retenir

Pour CSS isolé, place les styles dans `LectureLayout.razor.css` si besoin.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/01 - Ateliers/TP 06.05 - Créer le layout LectureLayout|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

---
type: corrige
parcours: blazor
chapitre: 6
partie: 1
atelier: 3
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 06.03 : Afficher le lien actif et le focus

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

```css
nav { display: flex; gap: .8rem; flex-wrap: wrap; }
a.active { font-weight: 700; text-decoration: underline; }
a:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 3px; }
```
Le style isolé est associé à `NavMenu.razor`.

## Vérifications à effectuer

1. Un lien actif se distingue.

2. La navigation clavier est possible.

3. L’indicateur de focus est perceptible.

## Point à retenir

Ne désactive pas les contours `outline` sans alternative accessible.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/01 - Ateliers/TP 06.03 - Afficher le lien actif et le focus|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

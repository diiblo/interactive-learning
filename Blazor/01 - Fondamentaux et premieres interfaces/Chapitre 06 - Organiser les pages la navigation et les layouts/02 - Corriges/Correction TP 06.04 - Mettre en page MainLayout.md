---
type: corrige
parcours: blazor
chapitre: 6
partie: 1
atelier: 4
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 06.04 : Mettre en page MainLayout

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

```razor
@inherits LayoutComponentBase
<div class="site-shell">
  <header class="site-header"><strong>CarnetDev</strong></header>
  <div class="site-content">
    <aside class="site-menu"><NavMenu /></aside>
    <main id="contenu-principal">@Body</main>
  </div>
</div>
```

## Vérifications à effectuer

1. Les trois pages ont le même en-tête et menu.

2. Le contenu de chaque page reste visible.

3. La mise en page ne déborde pas sur mobile.

## Point à retenir

Ne place pas `@rendermode InteractiveServer` directement sur le layout.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/01 - Ateliers/TP 06.04 - Mettre en page MainLayout|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

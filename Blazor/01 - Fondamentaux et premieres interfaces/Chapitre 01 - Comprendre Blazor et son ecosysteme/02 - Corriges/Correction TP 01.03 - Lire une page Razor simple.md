---
type: corrige
parcours: blazor
chapitre: 1
atelier: 3
tags: [blazor, corrige]
---

# Corrigé — TP 01.03 : Lire une page Razor simple

> **Méthode :** compare d’abord ton raisonnement ou ton résultat à cette solution. Il existe parfois plusieurs réponses valides.

## Résultat attendu

La route est `/a-propos`, le titre d’onglet est « À propos », le titre visible est « À propos de CarnetDev » et le lien renvoie vers `/`.

## Exemple de commande / code

```razor
@page "/a-propos"
<PageTitle>À propos</PageTitle>
<h1>À propos de CarnetDev</h1>
<a href="/">Accueil</a>
```

## Contrôle point par point

1. **Vérifie :** La route est identifiée exactement.

2. **Vérifie :** Le titre d’onglet n’est pas confondu avec le titre de page.

## Si ton résultat diffère

- `PageTitle` ne remplace pas une balise `h1`.

## Bilan

Explique en une phrase **pourquoi** la solution fonctionne. Si tu n’es pas capable de la justifier, refais l’atelier sans regarder.

[[01 - Fondamentaux et premieres interfaces/Chapitre 01 - Comprendre Blazor et son ecosysteme/01 - Ateliers/TP 01.03 - Lire une page Razor simple|Revenir à l’atelier]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 01 - Comprendre Blazor et son ecosysteme/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

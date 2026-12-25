---
type: corrige
parcours: blazor
chapitre: 3
atelier: 2
tags: [blazor, corrige]
---

# Corrigé — TP 03.02 : Personnaliser la page d’accueil

> **Méthode :** compare d’abord ton raisonnement ou ton résultat à cette solution. Il existe parfois plusieurs réponses valides.

## Résultat attendu

Une page d’accueil possède un seul `h1`, un `PageTitle` et un contenu utile. Le rendu est du HTML créé à partir d’un composant Razor.

## Exemple de commande / code

```razor
@page "/"
<PageTitle>CarnetDev — Accueil</PageTitle>

<h1>Bienvenue sur CarnetDev</h1>
<p>Mon laboratoire Blazor : apprendre, pratiquer et progresser.</p>
<ul>
    <li>Comprendre les pages web</li>
    <li>Construire des interfaces</li>
    <li>Valider chaque exercice</li>
</ul>
```

## Contrôle point par point

1. **Vérifie :** Le titre et les objectifs sont visibles.

2. **Vérifie :** La racine `/` répond toujours.

3. **Vérifie :** Le titre d’onglet est explicite.

## Si ton résultat diffère

- Ne supprime pas `@page "/"`.

## Bilan

Explique en une phrase **pourquoi** la solution fonctionne. Si tu n’es pas capable de la justifier, refais l’atelier sans regarder.

[[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/01 - Ateliers/TP 03.02 - Personnaliser la page d’accueil|Revenir à l’atelier]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

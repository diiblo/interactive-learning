---
type: corrige
parcours: blazor
chapitre: 2
atelier: 4
tags: [blazor, corrige]
---

# Corrigé — TP 02.04 : Restaurer et compiler

> **Méthode :** compare d’abord ton raisonnement ou ton résultat à cette solution. Il existe parfois plusieurs réponses valides.

## Résultat attendu

`restore` résout les packages ; `build` compile. Sur une création propre avec SDK adapté et dépendances accessibles, `dotnet build` doit afficher zéro erreur.

## Exemple de commande / code

```powershell
cd BlazorLab
dotnet restore
dotnet build
```

## Contrôle point par point

1. **Vérifie :** Compilation terminée sans erreur.

2. **Vérifie :** La sortie des deux commandes est distinguée.

## Si ton résultat diffère

- Ne supprime pas les répertoires au hasard pour « réparer » NuGet.

## Bilan

Explique en une phrase **pourquoi** la solution fonctionne. Si tu n’es pas capable de la justifier, refais l’atelier sans regarder.

[[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/01 - Ateliers/TP 02.04 - Restaurer et compiler|Revenir à l’atelier]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

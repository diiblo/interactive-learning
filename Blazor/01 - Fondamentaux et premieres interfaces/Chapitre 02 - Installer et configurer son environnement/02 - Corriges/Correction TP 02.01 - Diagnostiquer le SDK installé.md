---
type: corrige
parcours: blazor
chapitre: 2
atelier: 1
tags: [blazor, corrige]
---

# Corrigé — TP 02.01 : Diagnostiquer le SDK installé

> **Méthode :** compare d’abord ton raisonnement ou ton résultat à cette solution. Il existe parfois plusieurs réponses valides.

## Résultat attendu

La liste doit contenir un SDK `10.0.xxx`. Le numéro de correctif peut changer. La sortie de `dotnet --version` montre la sélection effective du dossier courant.

## Exemple de commande / code

```powershell
dotnet --info
dotnet --list-sdks
dotnet --version
```

## Contrôle point par point

1. **Vérifie :** La commande répond.

2. **Vérifie :** Un SDK 10 est listé.

3. **Vérifie :** La différence entre SDK installé et sélectionné est expliquée.

## Si ton résultat diffère

- Une version 9 sélectionnée peut dépendre de `global.json`.

## Bilan

Explique en une phrase **pourquoi** la solution fonctionne. Si tu n’es pas capable de la justifier, refais l’atelier sans regarder.

[[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/01 - Ateliers/TP 02.01 - Diagnostiquer le SDK installé|Revenir à l’atelier]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

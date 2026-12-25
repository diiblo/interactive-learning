---
type: corrige
parcours: blazor
chapitre: 2
atelier: 3
tags: [blazor, corrige]
---

# Corrigé — TP 02.03 : Créer la Blazor Web App

> **Méthode :** compare d’abord ton raisonnement ou ton résultat à cette solution. Il existe parfois plusieurs réponses valides.

## Résultat attendu

Commande attendue ci-dessous. `--all-interactive` configure l’interactivité globale du modèle, sans devoir ajouter `@rendermode InteractiveServer` aux pages de ce laboratoire.

## Exemple de commande / code

```powershell
dotnet new blazor -n BlazorLab -o BlazorLab -f net10.0 -int Server -au None --all-interactive
```

## Contrôle point par point

1. **Vérifie :** Le dossier BlazorLab est créé.

2. **Vérifie :** Le projet cible net10.0.

3. **Vérifie :** Tu sais pourquoi nous avons choisi le mode Server.

## Si ton résultat diffère

- Ne crée pas `BlazorLab` dans un autre projet Blazor.

- Ne remplace pas le code généré avant le premier build.

## Bilan

Explique en une phrase **pourquoi** la solution fonctionne. Si tu n’es pas capable de la justifier, refais l’atelier sans regarder.

[[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/01 - Ateliers/TP 02.03 - Créer la Blazor Web App|Revenir à l’atelier]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

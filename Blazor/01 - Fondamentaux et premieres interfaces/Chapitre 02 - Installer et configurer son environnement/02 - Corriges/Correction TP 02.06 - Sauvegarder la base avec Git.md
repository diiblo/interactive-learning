---
type: corrige
parcours: blazor
chapitre: 2
atelier: 6
tags: [blazor, corrige]
---

# Corrigé — TP 02.06 : Sauvegarder la base avec Git

> **Méthode :** compare d’abord ton raisonnement ou ton résultat à cette solution. Il existe parfois plusieurs réponses valides.

## Résultat attendu

`git init` initialise l’historique. Le `.gitignore` évite les artefacts de build. `git status` doit indiquer un répertoire propre après le commit, si aucun autre fichier n’a changé.

## Exemple de commande / code

```powershell
git init
git add .
git commit -m "chore: initialiser le laboratoire Blazor"
git status
```

## Contrôle point par point

1. **Vérifie :** Les fichiers compilés ne sont pas suivis.

2. **Vérifie :** Un commit initial existe.

3. **Vérifie :** L’arbre de travail est propre après commit.

## Si ton résultat diffère

- Ne commite ni fichiers secrets, ni dossiers `bin` / `obj`.

## Bilan

Explique en une phrase **pourquoi** la solution fonctionne. Si tu n’es pas capable de la justifier, refais l’atelier sans regarder.

[[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/01 - Ateliers/TP 02.06 - Sauvegarder la base avec Git|Revenir à l’atelier]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

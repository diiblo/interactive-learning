---
type: corrige
parcours: blazor
chapitre: 2
atelier: 5
tags: [blazor, corrige]
---

# Corrigé — TP 02.05 : Démarrer, vérifier et arrêter

> **Méthode :** compare d’abord ton raisonnement ou ton résultat à cette solution. Il existe parfois plusieurs réponses valides.

## Résultat attendu

La preuve finale comprend une URL `localhost` ouverte, l’affichage d’accueil et une session arrêtée avec `Ctrl+C`. `dotnet watch run` aide à observer les changements.

## Exemple de commande / code

```powershell
dotnet run
# Ctrl+C

dotnet watch run
# Si HTTPS local pose problème :
dotnet dev-certs https --trust
```

## Contrôle point par point

1. **Vérifie :** La page répond depuis le navigateur.

2. **Vérifie :** Les deux modes de lancement sont compris.

3. **Vérifie :** L’application s’arrête proprement.

## Si ton résultat diffère

- N’invente pas un numéro de port, lis la sortie.

- Un avertissement HTTPS local n’est pas un échec de compilation.

## Bilan

Explique en une phrase **pourquoi** la solution fonctionne. Si tu n’es pas capable de la justifier, refais l’atelier sans regarder.

[[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/01 - Ateliers/TP 02.05 - Démarrer, vérifier et arrêter|Revenir à l’atelier]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

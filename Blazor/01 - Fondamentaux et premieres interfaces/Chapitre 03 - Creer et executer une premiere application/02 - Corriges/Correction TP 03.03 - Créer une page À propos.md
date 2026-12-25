---
type: corrige
parcours: blazor
chapitre: 3
atelier: 3
tags: [blazor, corrige]
---

# Corrigé — TP 03.03 : Créer une page À propos

> **Méthode :** compare d’abord ton raisonnement ou ton résultat à cette solution. Il existe parfois plusieurs réponses valides.

## Résultat attendu

La directive `@page` déclare la route dans une Blazor Web App ; le routage des composants existants ne nécessite pas de contrôleur MVC.

## Exemple de commande / code

```razor
@page "/a-propos"
<PageTitle>À propos — CarnetDev</PageTitle>

<h1>À propos de CarnetDev</h1>
<p>Cette application accompagne mon apprentissage de Blazor.</p>
<a href="/">Accueil</a>
```

## Contrôle point par point

1. **Vérifie :** La route directe répond.

2. **Vérifie :** Le lien de retour fonctionne.

3. **Vérifie :** Le composant n’a pas besoin d’ajout dans `Program.cs`.

## Si ton résultat diffère

- Le nom du fichier commence par une majuscule.

## Bilan

Explique en une phrase **pourquoi** la solution fonctionne. Si tu n’es pas capable de la justifier, refais l’atelier sans regarder.

[[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/01 - Ateliers/TP 03.03 - Créer une page À propos|Revenir à l’atelier]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

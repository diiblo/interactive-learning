---
type: corrige
parcours: blazor
chapitre: 3
atelier: 6
tags: [blazor, corrige]
---

# Corrigé — TP 03.06 : Livrer CarnetDev V1

> **Méthode :** compare d’abord ton raisonnement ou ton résultat à cette solution. Il existe parfois plusieurs réponses valides.

## Résultat attendu

Une livraison correcte contient une application fonctionnelle, une fiche de recette vérifiable et un commit. Le projet n’a ni authentification ni stockage : ces éléments restent hors périmètre du lot 01.

## Exemple de commande / code

```powershell
# Dans BlazorLab, après arrêt de la session active
dotnet build
git add .
git commit -m "feat: creer CarnetDev V1"
```

## Contrôle point par point

1. **Vérifie :** Les trois routes sont accessibles.

2. **Vérifie :** Le projet compile sans erreur.

3. **Vérifie :** La recette indique clairement réussi / à corriger.

4. **Vérifie :** Le travail est versionné.

## Si ton résultat diffère

- Une page visuellement réussie ne suffit pas si `dotnet build` échoue.

- Évite de marquer un test comme réussi si tu ne l’as pas exécuté.

## Bilan

Explique en une phrase **pourquoi** la solution fonctionne. Si tu n’es pas capable de la justifier, refais l’atelier sans regarder.

[[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/01 - Ateliers/TP 03.06 - Livrer CarnetDev V1|Revenir à l’atelier]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]

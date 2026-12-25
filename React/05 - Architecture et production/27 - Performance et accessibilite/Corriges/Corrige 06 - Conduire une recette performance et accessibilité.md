# Corrigé 06 — Conduire une recette performance et accessibilité

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

On couple plusieurs techniques parce qu’aucune n’offre une certitude totale. Les résultats mesurés et les limites doivent apparaître dans la recette.

## Solution de référence

```ts
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';
test('audit automatique de base', async ({page})=>{
  await page.goto('/');
  const results=await new AxeBuilder({page}).analyze();
  expect(results.violations).toEqual([]);
});
// À compléter dans un compte rendu :
// - tests exécutés et résultat,
// - parcours au clavier et sur mobile,
// - métriques issues d’une mesure réelle,
// - limitations et incidents restants.
```

## Contrôle de la solution

Une suite axe verte ne garantit pas l’accessibilité universelle. Ajoute une lecture manuelle des messages et des états pour chaque rôle métier.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/27 - Performance et accessibilite/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/27 - Performance et accessibilite/TP/TP 06 - Conduire une recette performance et accessibilité|Relire l'énoncé]].

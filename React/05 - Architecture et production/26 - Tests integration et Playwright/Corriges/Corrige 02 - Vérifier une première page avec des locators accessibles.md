# Corrigé 02 — Vérifier une première page avec des locators accessibles

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

Une assertion automatique de visibilité attend l’apparition de l’élément et échoue si le libellé accessible disparaît.

## Solution de référence

```ts
import { test, expect } from '@playwright/test';
test('accueil', async ({page}) => {
  await page.goto('/');
  await expect(page.getByRole('heading',{name:'React Quality Lab'})).toBeVisible();
  await expect(page.getByRole('textbox',{name:'Nouvelle tâche'})).toBeVisible();
  await expect(page.getByRole('button',{name:'Ajouter'})).toBeVisible();
});
```

## Contrôle de la solution

Modifie temporairement le titre H1 et constate l’échec attendu : le test protège bien une exigence visible.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/26 - Tests integration et Playwright/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/26 - Tests integration et Playwright/TP/TP 02 - Vérifier une première page avec des locators accessibles|Relire l'énoncé]].

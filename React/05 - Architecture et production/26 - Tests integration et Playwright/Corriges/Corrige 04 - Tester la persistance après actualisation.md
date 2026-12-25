# Corrigé 04 — Tester la persistance après actualisation

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

La page est réellement rechargée : le composant React redémarre et relit les données stockées.

## Solution de référence

```ts
test('persistance locale',async({page})=>{
  await page.goto('/');
  await page.getByRole('button',{name:'Réinitialiser les données'}).click();
  await page.getByRole('textbox',{name:'Nouvelle tâche'}).fill('Conserver mon exercice');
  await page.getByRole('button',{name:'Ajouter'}).click();
  await expect(page.getByText('Conserver mon exercice')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Conserver mon exercice')).toBeVisible();
});
```

## Contrôle de la solution

Un test similaire sur TeamSpace devra réouvrir une nouvelle session et relire la tâche via l’API authentifiée.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/26 - Tests integration et Playwright/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/26 - Tests integration et Playwright/TP/TP 04 - Tester la persistance après actualisation|Relire l'énoncé]].

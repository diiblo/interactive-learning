# Corrigé 06 — Isoler les tests et diagnostiquer une régression

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

La configuration `trace` et `screenshot` permet de comprendre une régression sans ajouter des `console.log` ou pauses arbitraires.

## Solution de référence

```ts
// Dans playwright.config.ts
use: {baseURL:'http://127.0.0.1:5173',
  trace:'on-first-retry',screenshot:'only-on-failure'},
// Dans e2e/task-flow.spec.ts
test.beforeEach(async({page})=>{
  await page.goto('/');
  await page.getByRole('button',{name:'Réinitialiser les données'}).click();
});
test('état initial isolé',async({page})=>{
  await expect(page.getByRole('checkbox')).toHaveCount(3);
});
```

## Contrôle de la solution

Pour un vrai backend, isoler une base de test et utiliser des comptes dédiés ; une réinitialisation de l’interface ne protège pas les données serveur.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/26 - Tests integration et Playwright/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/26 - Tests integration et Playwright/TP/TP 06 - Isoler les tests et diagnostiquer une régression|Relire l'énoncé]].

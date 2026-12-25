# Corrigé 03 — Créer et filtrer une tâche en navigateur

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

Playwright teste le même chemin qu’un utilisateur : DOM, interactions, rendu et changement de statut.

## Solution de référence

```ts
test('crée, filtre et termine', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button',{name:'Réinitialiser les données'}).click();
  await page.getByRole('textbox',{name:'Nouvelle tâche'}).fill('Réviser Playwright');
  await page.getByRole('button',{name:'Ajouter'}).click();
  await page.getByRole('searchbox',{name:'Rechercher une tâche'}).fill('Playwright');
  const task=page.getByRole('checkbox',{name:'Terminer Réviser Playwright'});
  await expect(task).toBeVisible();
  await task.check();
  await expect(task).toBeChecked();
});
```

## Contrôle de la solution

Si la sélection trouve deux cases, précise le nom : un locator ambigu doit être corrigé, pas contourné par `first()`.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/26 - Tests integration et Playwright/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/26 - Tests integration et Playwright/TP/TP 03 - Créer et filtrer une tâche en navigateur|Relire l'énoncé]].

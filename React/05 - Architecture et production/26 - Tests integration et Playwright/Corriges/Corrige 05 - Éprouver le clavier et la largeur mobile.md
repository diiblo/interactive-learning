# Corrigé 05 — Éprouver le clavier et la largeur mobile

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

Ce test est une vérification initiale, non un audit complet de lecteur d’écran ni une preuve de l’absence de scroll horizontal.

## Solution de référence

```ts
test('clavier et mobile',async({page})=>{
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip=page.getByRole('link',{name:'Aller au contenu'});
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#contenu$/);
  await page.setViewportSize({width:390,height:844});
  await expect(page.getByRole('button',{name:'Ajouter'})).toBeVisible();
});
```

## Contrôle de la solution

La vérification manuelle complète doit encore inclure le zoom navigateur et l’ordre de navigation de tous les contrôles.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/26 - Tests integration et Playwright/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/26 - Tests integration et Playwright/TP/TP 05 - Éprouver le clavier et la largeur mobile|Relire l'énoncé]].

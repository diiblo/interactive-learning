# Corrigé 01 — Configurer Playwright et démarrer Vite automatiquement

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

Le serveur configuré garantit le même environnement et réduit les « cela fonctionne chez moi ».

## Solution de référence

```ts
// playwright.config.ts — extrait essentiel
export default defineConfig({
  testDir: './e2e',
  use: {baseURL:'http://127.0.0.1:5173'},
  webServer: {
    command:'npm run dev -- --host 127.0.0.1 --port 5173 --strictPort',
    url:'http://127.0.0.1:5173', reuseExistingServer:!process.env.CI,
  },
});
// e2e/smoke.spec.ts
import {test,expect} from '@playwright/test';
test('page accessible',async({page})=>{
  await page.goto('/');
  await expect(page).toHaveTitle('React Quality Lab');
});
```

## Contrôle de la solution

Si la commande échoue avec « browser not installed », exécute `npx playwright install chromium`. Le code contient une configuration complète.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/26 - Tests integration et Playwright/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/26 - Tests integration et Playwright/TP/TP 01 - Configurer Playwright et démarrer Vite automatiquement|Relire l'énoncé]].

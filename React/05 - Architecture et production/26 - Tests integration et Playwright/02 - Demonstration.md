# Démonstration — Créer une tâche dans un vrai navigateur

## Étape 1 — Installer Chromium et lancer le test

```bash
cd "Ressources/Code/ReactLab-Lot09"
npm install
npx playwright install chromium
npm run e2e
```

Le `webServer` de `playwright.config.ts` lance Vite. Aucun serveur à démarrer manuellement.

## Étape 2 — Lire les actions et observations

```ts
test('parcours création', async ({page}) => {
  await page.goto('/');
  await page.getByRole('textbox',{name:'Nouvelle tâche'}).fill('Livrer la version');
  await page.getByRole('button',{name:'Ajouter'}).click();
  await expect(page.getByText('Livrer la version')).toBeVisible();
});
```

Sépare les **actions** (fill, click) des **observations** (expect). Ne mets pas de `waitForTimeout` : l'assertion attend automatiquement.

## Étape 3 — Faire échouer intentionnellement

Change le texte attendu et lance `npm run e2e`. Lis le message d’échec. Lance `npm run e2e:ui` pour voir le détail.

## Étape 4 — Un test ne doit pas polluer les autres

Observe `test.beforeEach` : réinitialisation des tâches au début. Exécute le même fichier plusieurs fois ; le résultat doit rester stable.

## Étape 5 — Transposer à TeamSpace

Prépare un scénario avec **un membre A** et **un membre B** qui tente d’accéder au projet A. L'attente principale porte sur le `403` de l'API, pas sur un bouton masqué dans React.

**Contrôle :** explique pourquoi le test React Testing Library ne suffit pas à prouver la persistance après rechargement.

# Chapitre 26 — Tests d'intégration et E2E avec Playwright

## Objectifs

- distinguer test de composant et test de parcours ;
- installer Playwright, configurer le navigateur et le serveur Vite ;
- sélectionner les éléments par rôle et nom accessible ;
- tester création, filtrage, actualisation, clavier et format mobile ;
- réduire les tests instables avec les attentes automatiques et l'isolation des données ;
- analyser un échec au moyen des traces et captures.

## 1. Ce qu'un navigateur apporte

Vitest + `jsdom` simule le DOM. **Playwright** ouvre Chromium, Firefox ou WebKit et vérifie ce que voit un utilisateur. Exemple de parcours : ouvrir l'application, créer « Contrôler les accès », cocher la tâche, actualiser et vérifier sa conservation.

Dans cette formation, **Quality Lab** utilise `localStorage` pour un laboratoire entièrement autonome. Les parcours **TeamSpace** nécessitent en plus l'API, des comptes fictifs et une remise à zéro de la base ou des données avant les tests. Un test de route React ne remplace pas un test serveur des rôles.

## 2. Installer et démarrer

```bash
npm install -D @playwright/test
npx playwright install chromium
npm run e2e
```

Le projet référence contient `playwright.config.ts` :

```ts
import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://127.0.0.1:5173' },
  projects: [{name:'chromium', use:{...devices['Desktop Chrome']}}],
  webServer: {
    command:'npm run dev -- --host 127.0.0.1 --port 5173 --strictPort',
    url:'http://127.0.0.1:5173',
    reuseExistingServer: !process.env.CI,
  },
});
```

`webServer` **démarre** le site avant le test, puis attend qu'il réponde. Ce mécanisme évite de devoir ouvrir manuellement un terminal Vite.

## 3. Premier vrai scénario

```ts
import { test, expect } from '@playwright/test';
test('ajouter une tâche', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Nouvelle tâche' })
    .fill('Ajouter une recette');
  await page.getByRole('button', { name: 'Ajouter' }).click();
  await expect(page.getByText('Ajouter une recette')).toBeVisible();
});
```

Le sélecteur `getByRole` résiste mieux aux changements CSS que `.btn-primary:nth-child(2)` et expose souvent les défauts d'étiquetage.

## 4. Pourquoi les attentes sont plus fiables que les temporisations

```ts
await expect(page.getByRole('checkbox', {
  name:'Terminer Ajouter une recette',
})).toBeVisible();
```

Cette assertion réessaie jusqu'à la réussite ou jusqu'au délai défini. Évite `waitForTimeout(2000)` : les tests deviennent lents et parfois instables en CI.

## 5. Les données : point critique de fiabilité

Un E2E ne doit pas dépendre de l'exécution d'un autre E2E. Dans le laboratoire, `test.beforeEach` réinitialise les tâches. Dans TeamSpace, crée un utilisateur/projet propre à chaque test, puis nettoie les ressources de manière sûre. Les sessions doivent être isolées : la connexion d'un admin ne doit pas modifier un test de membre.

Pour les API, un scénario d'accès interdit **doit déclencher une requête au backend** et vérifier sa réponse `403`. Cliquer sur une page interdite dans React ne suffit pas.

## 6. Persistance et actualisation

Le test commence par créer une tâche, attend son affichage, utilise `page.reload()`, puis vérifie que le texte apparaît toujours. Cela prouve un comportement complet — **dans l'exemple local uniquement**. Dans TeamSpace, il faudra plutôt tester les données enregistrées côté serveur.

## 7. Clavier et mobile

Teste un lien d'évitement (« Aller au contenu ») au clavier : `Tab` lui donne le focus, `Enter` déplace vers le contenu. Vérifie aussi les formulaires dans une largeur de **390 px**. La simulation mobile n'est pas un audit exhaustif : complète avec un appareil et, si possible, un lecteur d'écran.

## 8. Diagnostiquer sans rendre la suite fragile

- `npm run e2e -- --headed` : voir le navigateur.
- `npm run e2e:ui` : exécuter/inspecter les scénarios.
- `npx playwright show-report` : rapport HTML, si généré.
- Traces `on-first-retry` et captures `only-on-failure` dans la configuration.
- Éviter les sélecteurs de classes CSS, délais fixes et tests interdépendants.

## Ressources

- https://playwright.dev/docs/intro
- https://playwright.dev/docs/test-webserver
- https://playwright.dev/docs/test-assertions

## À retenir

Un E2E fiable décrit un **parcours observable** ; il contrôle l'état avant et après l'action, sans compter sur le hasard ni sur des données provenant d'un autre test.

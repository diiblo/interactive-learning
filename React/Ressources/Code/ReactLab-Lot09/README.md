# React Quality Lab — Lot 09

Ce laboratoire **autonome** accompagne les chapitres 25 à 27. Il reproduit une petite interface de tâches pour apprendre à la tester sans lancer l'API de TeamSpace. Il **ne remplace pas** TeamSpace : applique ensuite la même stratégie aux scénarios réels de `Projets/03 - TeamSpace/Code`.

## Installation

Requiert Node.js 22+ et npm. Dans ce dossier :

```sh
npm install
npm run dev
npm test
npx playwright install chromium
npm run e2e
npm run build
```

Optionnel : `npm run test:coverage` (couverture), `npm run e2e:ui` (inspection des scénarios). Le lancement Playwright démarre automatiquement Vite sur `http://127.0.0.1:5173`.

**Silos de tests** : `src/domain/*.test.ts` (unitaires), `src/components/*.test.tsx` (composants), `e2e/*.spec.ts` (navigateur). Les tests de sécurité backend doivent continuer à s'exécuter dans TeamSpace : un test React ne suffit pas pour vérifier l'autorisation de l'API.

## Fonctionnalités

- Tâches préchargées, ajout validé, recherche, case terminée, statistiques.
- Sauvegarde locale et bouton de réinitialisation (tests E2E indépendants).
- Sémantique et focus clavier, adaptation mobile, préférence de mouvement réduit.
- `filterTasks` et `getTaskStats` sont des fonctions pures.

## Limites

Projet pédagogique sans authentification ni serveur. Les tests E2E nécessitent les navigateurs installés ; les dépendances doivent être téléchargées sur ta machine. Les tests axe détectent une **partie** des défauts : compléter avec inspection clavier, lecteurs d'écran et contrôle manuel.

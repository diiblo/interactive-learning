# TP 01 — Configurer Playwright et démarrer Vite automatiquement

**Chapitre :** 26 · **Difficulté :** Application · **Durée indicative :** 20 à 32 minutes

## Situation

Les E2E doivent fonctionner sur une machine propre en une commande.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/26 - Tests integration et Playwright/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/26 - Tests integration et Playwright/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Installe `@playwright/test` et le navigateur Chromium.
2. Dans `playwright.config.ts`, définis `testDir`, `baseURL` et `webServer` pour Vite.
3. Crée `e2e/smoke.spec.ts` qui ouvre `/` et vérifie le titre de page.
4. Lance `npm run e2e` après avoir arrêté le serveur Vite : Playwright doit le démarrer.

## Critères de réussite

- [ ] Le site se lance automatiquement.
- [ ] Une assertion sur le titre passe.
- [ ] Aucun délai fixe ni intervention manuelle nécessaires.

## Indice (à lire après une première tentative)

Le script Vite doit écouter `127.0.0.1:5173` et correspondre à l’URL `webServer`.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/26 - Tests integration et Playwright/Corriges/Corrige 01 - Configurer Playwright et démarrer Vite automatiquement|Ouvrir le corrigé du TP 01]]

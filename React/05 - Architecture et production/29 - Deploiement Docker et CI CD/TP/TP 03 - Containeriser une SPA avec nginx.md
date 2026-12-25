# TP 03 — Containeriser une SPA avec nginx

**Chapitre 29 · Niveau : Application · Durée indicative : 40 min**

## Situation

Il faut livrer une application Vite avec une image Docker construite en plusieurs étapes.

## Avant de commencer

- Lire [[05 - Architecture et production/29 - Deploiement Docker et CI CD/01 - Cours|le cours]] et [[05 - Architecture et production/29 - Deploiement Docker et CI CD/02 - Demonstration|la démonstration]].
- Travaille dans **ta propre copie** du code fourni. Note les commandes et les résultats.
- N'ouvre pas la correction avant d'avoir tenté le TP.

## Travail demandé

1. Génère et conserve un `package-lock.json`.
2. Copie le `Dockerfile.vite`, nginx.conf et `.dockerignore` fournis dans le projet Vite.
3. Construis l’image locale.
4. Démarre le conteneur et vérifie la page.

## Critères de réussite

- [ ] L’image runtime ne contient pas le code source TypeScript ni `node_modules`.
- [ ] L’interface répond sur localhost:8080.
- [ ] Le build utilise un lockfile.

## À vérifier

Test `http://localhost:8080` et note la taille de l’image.

## Corrigé

[[05 - Architecture et production/29 - Deploiement Docker et CI CD/Corriges/Corrige 03 - Containeriser une SPA avec nginx|Voir le corrigé du TP 03]]

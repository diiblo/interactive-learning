# Déploiement Lot 10 — Vite et Next.js

## SPA Vite

1. Copier `Dockerfile.vite` sous le nom `Dockerfile`, ainsi que `nginx.conf` et `.dockerignore` **à la racine d'une app Vite**.
2. Dans cette app : `npm install` pour créer un `package-lock.json` absent, puis `npm run build`.
3. Exécuter `docker build -t reactlab:local .` puis `docker run --rm -p 8080:80 reactlab:local`.
4. Vérifier `/` et une route SPA directe après F5.

**Cette image ne contient pas de backend.** Les projets TeamSpace/WorkBoard doivent héberger leur API et WebSocket ailleurs, avec un reverse proxy explicite.

## CI

`quality.yml` est un **modèle à adapter**. Le copier dans `.github/workflows/` du projet concerné. Il nécessite `package-lock.json`. Les tests API sont nécessaires pour les projets possédant `test:api` ; ne laisse pas un pipeline exécuter une commande absente.

## Next.js SSR

Le projet `Ressources/Code/NextRender-Lot10` contient son Dockerfile `output: standalone`. **Ne copie pas le Dockerfile nginx Vite dans un serveur Next.js**, ni inversement.

## Avant exposition publique

TLS, cookies `Secure`, gestion de sessions, stockage persistant, sauvegardes, supervision, permissions, politique de secrets, protection upload, stratégie de montée de version et rollback.

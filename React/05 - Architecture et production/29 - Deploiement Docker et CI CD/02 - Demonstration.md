# Démonstration — Transformer une application en artefact livrable

1. Ouvre `Ressources/Code/Deploiement-Lot10` et lis le README.
2. Dans une copie de l'application Vite (`ReactLab-Lot09`), exécute `npm install`, puis `npm run build` et `npm run preview`.
3. Copie le `Dockerfile.vite` sous le nom `Dockerfile`, ainsi que `nginx.conf` et `.dockerignore` à la racine du projet, sans écraser tes fichiers sans sauvegarde.
4. Construis l'image : `docker build -t reactlab:local .`, puis lance-la avec `docker run --rm -p 8080:80 reactlab:local`.
5. Visite l'accueil puis recharge une **route SPA** existante. Vérifie la configuration `try_files`.
6. Lis `quality.yml` et place-le sous `.github/workflows/quality.yml`. Avant d'exécuter la CI, crée et versionne `package-lock.json` pour autoriser `npm ci`.
7. Prépare une fiche d'exploitation : version, URL, cinq tests de fumée, responsable et marche arrière.

**Point de vigilance :** ce conteneur ne démarre pas l'API locale des projets métier ; un vrai déploiement doit préciser où tourne le backend et comment `/api`/`/ws` sont acheminés.

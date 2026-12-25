# Chapitre 29 — Déploiement, Docker et CI/CD

> **Objectif :** transformer un projet local en artefact reproductible, le contrôler automatiquement et prévoir son exploitation.

## 1. Faire la différence entre « ça marche chez moi » et « c'est livrable »

En production, il faut au minimum : un code versionné, des dépendances reproductibles, des variables de configuration explicites, une compilation vérifiée, un hébergement adapté, des contrôles de santé et un retour arrière possible.

**Étapes :** source → validation → build → artefact → déploiement → tests de fumée → observation → retour arrière si nécessaire.

## 2. Construire une application Vite

Dans un projet React + Vite (par exemple `ReactLab-Lot09`) :

```bash
npm install                # une fois pour créer le lockfile si absent
npm run build             # TypeScript puis Vite selon package.json
npm run preview           # inspection locale de la version construite
```

Quand `package-lock.json` est **commité**, utilise ensuite `npm ci` dans les pipelines. Vite génère typiquement `dist/`. Un serveur web statique doit servir les fichiers JS/CSS et renvoyer `index.html` pour les routes SPA (`/projets/12`) s'il n'existe pas de fichier physique à cette adresse.

## 3. Configuration et secrets

```env
# .env.example — uniquement des valeurs publiques
VITE_API_BASE_URL=/api
```

Les variables `VITE_*` sont intégrées au code client lors du build. **Jamais de clé privée, mot de passe, secret de session ou token de service dans ce fichier.** Les secrets appartiennent à un backend ou à une plateforme serveur, configurés par l'environnement d'exécution. Un fichier `.env` local sensible ne doit pas être commité.

## 4. Docker : construire puis servir

Pour une SPA Vite, le premier stage installe et construit, le second sert les fichiers statiques avec nginx :

```dockerfile
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

Fichier `nginx.conf` :

```nginx
server {
  listen 80;
  server_name _;
  root /usr/share/nginx/html;
  index index.html;
  location / { try_files $uri $uri/ /index.html; }
  location /assets/ { try_files $uri =404; }
}
```

**Ce conteneur sert uniquement le frontend.** Il ne remplace pas l'API de TeamSpace. Il faut héberger l'API séparément et configurer le reverse proxy pour `/api` et `/ws` si nécessaires. Les exemples du cours restent locaux, pas une infrastructure production prête à exposer sur Internet.

```bash
docker build -t reactlab:lot10 .
docker run --rm -p 8080:80 reactlab:lot10
```

## 5. Next.js n'est pas forcément un site statique

Un projet Next.js nécessitant SSR, routes serveur ou mutations ne doit pas être publié en recopiant seulement `dist/` de Vite. Next.js prend en charge un serveur Node, un conteneur Docker ou l'export statique **avec limites**. Avec `output: 'standalone'`, on peut exécuter le serveur généré (`server.js`) dans une image de production. Attention aux assets `.next/static` et `public/`, à copier explicitement.

Le dossier `Ressources/Code/NextRender-Lot10` contient une configuration autonome et un Dockerfile de référence pour ce cas.

## 6. Automatiser avec GitHub Actions

Un pipeline de qualité minimal doit arrêter la livraison si les étapes critiques échouent :

```yaml
name: quality
on:
  push:
  pull_request:
jobs:
  verify:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run build
```

Le workflow suppose qu'un fichier **`package-lock.json` existe** au bon endroit. Pour des tests, ajoute `npm test -- --run` seulement si le projet possède réellement cette commande. Pour Playwright, installe les navigateurs requis dans la CI et configure `webServer` de manière déterministe. N'invente pas une étape « test vert » sans l'avoir exécutée.

## 7. Déploiement sans mauvaises surprises

- Taguer des versions identifiables (`v1.0.0` ou hash de commit), éviter `latest` pour les retours arrière.
- Vérifier les variables et l'URL de l'API dans l'environnement cible.
- Tester au minimum accueil, route profonde, authentification, erreurs de réseau et droits.
- Pour un serveur stateful, prévoir les sauvegardes et un plan de migration ; **jamais** compter sur la mémoire d'un processus ou le système de fichiers éphémère.
- Surveiller les erreurs et la latence ; documenter la procédure de rollback.
- Protéger l'accès public par HTTPS et configurer correctement les cookies `Secure`, les en-têtes et la politique réseau.

## Démonstration guidée

Utilise `Ressources/Code/Deploiement-Lot10` pour appliquer le Dockerfile nginx à une application Vite, puis construire l'exemple Next.js séparé. Lis les notes sur la différence entre déploiement statique et application serveur.

## Ressources officielles

- https://docs.docker.com/get-started/docker-concepts/building-images/multi-stage-builds/
- https://docs.docker.com/guides/nextjs/
- https://nextjs.org/docs/app/getting-started/deploying
- https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs

**À retenir :** la production exige un build traçable, un pipeline reproductible et des critères de retour arrière, pas seulement une commande `npm run build`.

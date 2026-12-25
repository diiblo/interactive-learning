# NextRender — Laboratoire Next.js App Router

Démonstration éducative : **Server Components**, bouton `'use client'`, routes dynamiques et `generateStaticParams`.

## Exécuter

```bash
npm install
npm run dev
# ouvrir http://localhost:3000
```

Pour inspecter la version construite : `npm run build`, puis `npm run start`.

La première installation nécessite le registre npm ; un `package-lock.json` sera créé. Committe-le avant de lancer une CI utilisant `npm ci`.

## Pages

- `/` : Server Component avec liste publique.
- `/projects` : liste publique des projets.
- `/projects/p1` et `/projects/p2` : pages dynamiques dont les paramètres sont attendus comme **Promise**.
- `/projects/inconnu` : page 404.
- Bouton « favoris » : état client **non persistant**.

## Déployer avec Docker

```bash
npm install
docker build -t nextrender:local .
docker run --rm -p 3000:3000 nextrender:local
```

Le conteneur utilise `output: 'standalone'` et copie les ressources statiques. Il n'expose aucune vraie donnée privée.

**Limites :** pas de base de données, pas de session, pas de contrôle utilisateur, pas d'API de production. Les démonstrations de rendu dépendent de la version et du build Next.js. Vérifie réellement les sorties de compilation.

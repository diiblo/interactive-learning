# BookShelf — Solution de référence

## Démarrage

Depuis la racine du coffre, ouvrir un premier terminal :

```bash
node Ressources/Tests/api-lot06.cjs
```

Dans un second terminal, ouvrir le dossier `Projets/02 - BookShelf/Solution/client` :

```bash
npm install
npm run dev
```

Ouvrir l'URL annoncée par Vite (par défaut http://127.0.0.1:5173). L’API est sur http://127.0.0.1:5616.

## Tests et livraison

```bash
npm test
npm run build
```

La base de données est **en mémoire** : les modifications disparaissent lorsque tu redémarres le serveur. C’est volontaire pour ce lot.

La solution est un laboratoire local **sans authentification** : ne pas exposer l'API en production. `VITE_API_URL` est public dans le bundle ; ne pas y placer de secret.

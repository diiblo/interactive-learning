# ShopFlow — application de référence

Exemple **pédagogique**, pas une boutique commerciale. Aucun vrai paiement, aucune authentification, pas de persistance serveur. Les commandes simulées sont conservées uniquement en mémoire du processus API ; ne saisis pas de vraies coordonnées.

## Prérequis

Node.js compatible Vite 7 (Node 20.19+ ou 22.12+) et npm.

## Démarrage (deux terminaux)

Terminal 1 :

```bash
npm install
npm run api
```

Terminal 2, dans le **même dossier** :

```bash
npm run dev
```

Ouvre l'URL affichée par Vite. L'API est à `http://127.0.0.1:8787`, le client passe par le proxy `/api` de Vite.

## Contrôles

```bash
npm run build
npm run test:api
```

`npm run test:api` teste la validation API sans dépendances externes. Il utilise un port libre et ne nécessite pas que le serveur principal soit démarré. L'installation npm et la compilation React doivent être faites sur ta machine si les dépendances ne sont pas disponibles dans l'environnement de livraison.

## Limites assumées

- Produits et commandes en **mémoire** : redémarrer l'API remet le stock initial et perd l'historique.
- Le panier local contient seulement IDs et quantités, jamais des coordonnées personnelles.
- La confirmation représente une **commande fictive**, pas un achat ni une transaction bancaire.
- Aucune garantie de déploiement en production : un vrai service demanderait base de données, authentification éventuelle, gestion des données personnelles et protection contre les abus.

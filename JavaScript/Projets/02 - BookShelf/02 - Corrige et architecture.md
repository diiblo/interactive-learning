# Corrigé et architecture — BookShelf

> À consulter après la réalisation des cinq étapes.

La solution est dans `Projets/02 - BookShelf/Solution/`.

## Flux de données

1. `main.js` associe les événements de l'utilisateur aux actions.
2. `api.js` envoie les requêtes, vérifie la réponse HTTP et convertit le JSON.
3. `state.js` fournit le tri, la recherche et une validation légère côté client.
4. `ui.js` construit les éléments du DOM via `document.createElement()` et `textContent`.
5. Le serveur valide **à nouveau** les données, affecte les identifiants et renvoie les statuts HTTP appropriés.

## Pourquoi cette organisation ?

Changer la couleur ou l'ordre des boutons ne doit pas modifier le service HTTP. Tester une recherche ne doit pas nécessiter un serveur. Le découpage rend chaque fonction plus facile à lire et à tester.

## Démarrage

Premier terminal, à la racine du coffre :

```bash
node Ressources/Tests/api-lot06.cjs
```

Second terminal, depuis `Projets/02 - BookShelf/Solution/client` :

```bash
npm install
npm run dev
npm test
npm run build
```

L'API écoute uniquement `127.0.0.1:5616`. Le client Vite utilise normalement `127.0.0.1:5173`.

## Vérifications essentielles

- Le bouton d'enregistrement est réactivé dans `finally`.
- Les erreurs venant du serveur sont affichées, sans remplacer l'interface entière par un message générique.
- Une réponse `204` n'est jamais décodée comme JSON.
- Les titres sont construits avec `textContent`, pas par concaténation de HTML.
- Une annulation pendant une lecture ne doit pas écraser une recherche plus récente.
- Les livres ne survivent pas au redémarrage de l'API : c'est une limite annoncée de l'exercice.

# Fiche pratique — Lot 09 Node.js

## Lancer et inspecter

```bash
node --version
node mon-script.mjs
node --watch mon-script.mjs
node --test Ressources/Tests/lot09.test.mjs
```

## Modules natifs

```js
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
```

## Signatures utiles

- `process.argv.slice(2)` : arguments de l’utilisateur.
- `process.env.NOM` : configuration fournie par l’environnement.
- `readFile(fichier, 'utf8')` : lire du texte.
- `writeFile(fichier, texte, 'utf8')` : écrire du texte ; remplace la cible.
- `http.createServer((req, res) => { ... })` : préparer le serveur.
- `server.listen(3000, '127.0.0.1')` : écouter seulement en local.
- `res.writeHead(201, { 'Content-Type': 'application/json' })` : créer une réponse HTTP.

## Codes HTTP usuels

| Code | Sens |
|---|---|
| 200 | succès avec contenu |
| 201 | ressource créée |
| 204 | succès sans corps |
| 400 | requête mal formée |
| 404 | absent |
| 405 | méthode non autorisée |
| 413 | corps trop volumineux |
| 415 | type de corps inattendu |
| 422 | validation métier échouée |
| 500 | erreur serveur |

## Erreurs fréquentes

1. `document is not defined` : ton script s’exécute côté Node sans DOM.
2. `ERR_MODULE_NOT_FOUND` : vérifier chemin relatif et extension `.mjs`.
3. `EADDRINUSE` : le port est déjà utilisé ; arrêter l’ancien serveur.
4. `fetch` avec 404 : vérifier explicitement `response.ok` ou `response.status`.
5. `JSON.parse` échoue : afficher le corps d’origine **sans divulguer de secrets**.
6. L’API du chapitre 27 perd les livres à l’arrêt : elle est **volontairement en mémoire**.

## Aller plus loin

- [Documentation Node.js](https://nodejs.org/api/)
- [CLI Node.js](https://nodejs.org/api/cli.html)
- [Système de fichiers](https://nodejs.org/api/fs.html)
- [Module HTTP](https://nodejs.org/api/http.html)

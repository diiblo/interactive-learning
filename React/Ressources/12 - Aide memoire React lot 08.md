# Aide-mémoire — Lot 08 : fichiers, WebSocket et sécurité

## Fichiers

- `input.files?.[0]` : récupération prudente d'un fichier.
- `await file.text()` : lecture textuelle locale.
- `file.size` : contrôle d'ergonomie, **répété côté serveur**.
- `new Blob([csv])` et `URL.createObjectURL(blob)` : téléchargement.
- `URL.revokeObjectURL(url)` : libération de la mémoire.
- CSV général : guillemets/virgules/retours à la ligne exigent un vrai parseur.
- Export tableur : prévenir les cellules commençant par `=`, `+`, `-`, `@`.

## WebSocket

- `new WebSocket(url)` ; événements `open`, `message`, `close`, `error`.
- `useEffect` installe les listeners et appelle `socket.close()` au nettoyage.
- HTTPS -> `wss://`.
- Une notification doit **invalider la requête**, pas déplacer des données privées dans le socket.
- Le serveur vérifie la session, l'origine et le projet autorisé.

## Erreurs

- `fetch` ne rejette pas automatiquement sur une réponse HTTP 403 ou 500.
- Vérifier `response.ok` puis traiter `status`.
- 401 = non authentifié ; 403 = accès refusé ; 413 = taille ; 415 = type.
- Error Boundary = erreur de **rendu**, pas erreurs `onClick` et async.
- Une protection de route React n'est pas une protection API.

## Commandes

```bash
cd 'Projets/03 - TeamSpace/Code'
npm install
npm run api
npm run dev
npm run test:api
```

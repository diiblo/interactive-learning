# Chapitre 27 — Démonstration guidée

### Démonstration : ton premier serveur

Crée `serveur.mjs` :

```js
import http from 'node:http';
const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }
  res.writeHead(404).end();
});
server.listen(3000, '127.0.0.1', () => console.log('http://127.0.0.1:3000/health'));
```

Lance `node serveur.mjs`. Ouvre l’URL donnée ou utilise :

```bash
curl -i http://127.0.0.1:3000/health
```

Arrête avec `Ctrl+C`. Observe `200`, `Content-Type` et le JSON. Le serveur reste actif tant qu’il écoute.

### Tester sans port fixe

Un serveur exportant `createApp()` peut être lancé sur le port `0` pour que l’OS choisisse un port libre. Les TP utilisent cette méthode dans le fichier de test : aucun risque de collision avec le port 3000.

[[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Retour au parcours]]

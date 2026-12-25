# Corrigé 27-01 — Répondre avec un serveur HTTP

## Raisonnement

Un serveur HTTP reçoit une requête, choisit une réponse et ferme cette réponse avec `res.end()`.

Séparer `createApp()` et `.listen()` simplifie les tests et évite d’imposer un port fixe.

## Solution JavaScript complète

```js
import http from 'node:http';
export function createApp() {
  return http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bonjour Node');
      return;
    }
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Introuvable');
  });
}
```

**Fichier exécutable :** `Code/CH27-TP01-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- Un serveur HTTP reçoit une requête, choisit une réponse et ferme cette réponse avec `res.end()`.
- Séparer `createApp()` et `.listen()` simplifie les tests et évite d’imposer un port fixe.

[[05 - Node et production/27 - Serveur HTTP et REST/TP/TP 01 - Répondre avec un serveur HTTP|Retour à l’énoncé]] · [[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Parcours du chapitre]]

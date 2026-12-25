# Corrigé 27-02 — Renvoyer du JSON avec les bons statuts

## Raisonnement

Les en-têtes indiquent le type de contenu. Une réponse 405 signifie que la route existe, mais pas pour cette méthode.

On ne retourne pas une page HTML en prétendant livrer une API JSON.

## Solution JavaScript complète

```js
import http from 'node:http';
export function createApp() {
  return http.createServer((req, res) => {
    if (req.url !== '/health') {
      res.writeHead(404).end(); return;
    }
    if (req.method !== 'GET') {
      res.writeHead(405, { Allow: 'GET' }).end(); return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok' }));
  });
}
```

**Fichier exécutable :** `Code/CH27-TP02-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- Les en-têtes indiquent le type de contenu. Une réponse 405 signifie que la route existe, mais pas pour cette méthode.
- On ne retourne pas une page HTML en prétendant livrer une API JSON.

[[05 - Node et production/27 - Serveur HTTP et REST/TP/TP 02 - Renvoyer du JSON avec les bons statuts|Retour à l’énoncé]] · [[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Parcours du chapitre]]

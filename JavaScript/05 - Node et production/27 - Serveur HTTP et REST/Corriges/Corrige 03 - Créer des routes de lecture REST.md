# Corrigé 27-03 — Créer des routes de lecture REST

## Raisonnement

Les routes REST décrivent des ressources. Les paramètres de requête filtrent ; la route `/books/:id` identifie un élément.

En mémoire signifie que les données ne survivent pas à un redémarrage. La base SQLite arrivera au chapitre 28.

## Solution JavaScript complète

```js
import http from 'node:http';
const books = [{ id: 1, title: 'Node pratique' }, { id: 2, title: 'JavaScript clair' }];
const send = (res, status, data) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
};
export function createApp() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (req.method !== 'GET') return send(res, 405, { error: 'Méthode non autorisée' });
    if (url.pathname === '/books') {
      const search = (url.searchParams.get('search') ?? '').toLowerCase();
      return send(res, 200, books.filter(b => b.title.toLowerCase().includes(search)));
    }
    const match = /^\/books\/([^/]+)$/.exec(url.pathname);
    if (match) {
      if (!/^[1-9]\d*$/.test(match[1])) return send(res, 400, { error: 'ID invalide' });
      const book = books.find(b => b.id === Number(match[1]));
      return send(res, book ? 200 : 404, book ?? { error: 'Introuvable' });
    }
    return send(res, 404, { error: 'Route introuvable' });
  });
}
```

**Fichier exécutable :** `Code/CH27-TP03-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- Les routes REST décrivent des ressources. Les paramètres de requête filtrent ; la route `/books/:id` identifie un élément.
- En mémoire signifie que les données ne survivent pas à un redémarrage. La base SQLite arrivera au chapitre 28.

[[05 - Node et production/27 - Serveur HTTP et REST/TP/TP 03 - Créer des routes de lecture REST|Retour à l’énoncé]] · [[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Parcours du chapitre]]

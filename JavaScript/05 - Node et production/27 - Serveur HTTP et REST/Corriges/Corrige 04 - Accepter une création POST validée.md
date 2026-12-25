# Corrigé 27-04 — Accepter une création POST validée

## Raisonnement

Une requête POST est un flux. Il faut limiter la taille lue pour éviter un abus mémoire et traiter JSON invalide sans interrompre le serveur.

Le header `Content-Type` n’assure pas que le contenu est du JSON valide ; il faut le parser et valider la structure.

## Solution JavaScript complète

```js
import http from 'node:http';
import { readJson, sendJson } from './CH27-http-utils.mjs';
export function createApp() {
  const books = [];
  return http.createServer(async (req, res) => {
    if (req.method !== 'POST' || req.url !== '/books') return sendJson(res, 404, { error: 'Route introuvable' });
    try {
      const body = await readJson(req);
      if (typeof body?.title !== 'string' || !body.title.trim() || body.title.length > 120) {
        return sendJson(res, 422, { error: 'Titre invalide' });
      }
      const book = { id: books.length + 1, title: body.title.trim() };
      books.push(book);
      res.setHeader('Location', `/books/${book.id}`);
      sendJson(res, 201, book);
    } catch (error) {
      sendJson(res, error.status ?? 500, { error: error.status ? error.message : 'Erreur serveur' });
    }
  });
}
```

**Fichier exécutable :** `Code/CH27-TP04-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- Une requête POST est un flux. Il faut limiter la taille lue pour éviter un abus mémoire et traiter JSON invalide sans interrompre le serveur.
- Le header `Content-Type` n’assure pas que le contenu est du JSON valide ; il faut le parser et valider la structure.

[[05 - Node et production/27 - Serveur HTTP et REST/TP/TP 04 - Accepter une création POST validée|Retour à l’énoncé]] · [[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Parcours du chapitre]]

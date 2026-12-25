# Corrigé 27-05 — Modifier et supprimer une ressource

## Raisonnement

PATCH modifie partiellement une ressource. DELETE retire une ressource. 204 signifie que la requête a réussi sans corps de réponse.

Le contenu d’un objet ne doit jamais être remplacé par une donnée client sans validation préalable.

## Solution JavaScript complète

```js
import http from 'node:http';
import { readJson, sendJson } from './CH27-http-utils.mjs';
export function createApp() {
  const books = [{ id: 1, title: 'Ancien titre' }];
  return http.createServer(async (req, res) => {
    const match = /^\/books\/([^/]+)$/.exec(req.url ?? '');
    if (!match) return sendJson(res, 404, { error: 'Route introuvable' });
    if (!/^[1-9]\d*$/.test(match[1])) return sendJson(res, 400, { error: 'ID invalide' });
    const index = books.findIndex(b => b.id === Number(match[1]));
    if (index < 0) return sendJson(res, 404, { error: 'Introuvable' });
    if (req.method === 'DELETE') { books.splice(index, 1); res.writeHead(204).end(); return; }
    if (req.method === 'PATCH') {
      try {
        const body = await readJson(req);
        if (typeof body?.title !== 'string' || !body.title.trim() || body.title.length > 120) {
          return sendJson(res, 422, { error: 'Titre invalide' });
        }
        books[index] = { ...books[index], title: body.title.trim() };
        return sendJson(res, 200, books[index]);
      } catch (error) {
        return sendJson(res, error.status ?? 500, { error: error.status ? error.message : 'Erreur serveur' });
      }
    }
    sendJson(res, 405, { error: 'Méthode non autorisée' });
  });
}
```

**Fichier exécutable :** `Code/CH27-TP05-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- PATCH modifie partiellement une ressource. DELETE retire une ressource. 204 signifie que la requête a réussi sans corps de réponse.
- Le contenu d’un objet ne doit jamais être remplacé par une donnée client sans validation préalable.

[[05 - Node et production/27 - Serveur HTTP et REST/TP/TP 05 - Modifier et supprimer une ressource|Retour à l’énoncé]] · [[05 - Node et production/27 - Serveur HTTP et REST/00 - Parcours|Parcours du chapitre]]

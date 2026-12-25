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

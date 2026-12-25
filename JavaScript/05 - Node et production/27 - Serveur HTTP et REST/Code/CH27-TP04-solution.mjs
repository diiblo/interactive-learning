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

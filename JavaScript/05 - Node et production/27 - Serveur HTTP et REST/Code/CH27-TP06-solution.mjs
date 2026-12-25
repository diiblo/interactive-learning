import http from 'node:http';
import { readJson, sendJson } from './CH27-http-utils.mjs';
const validTitle = value => typeof value === 'string' && !!value.trim() && value.length <= 120;
export function createApp() {
  const books = [{ id: 1, title: 'JavaScript de A à Z' }];
  let nextId = 2;
  return http.createServer(async (req, res) => {
    try {
      const pathname = new URL(req.url, 'http://localhost').pathname;
      if (pathname === '/health') {
        if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return sendJson(res, 405, { error: 'Méthode non autorisée' }); }
        return sendJson(res, 200, { status: 'ok' });
      }
      if (pathname === '/books') {
        if (req.method === 'GET') return sendJson(res, 200, books);
        if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return sendJson(res, 405, { error: 'Méthode non autorisée' }); }
        const body = await readJson(req);
        if (!validTitle(body?.title)) return sendJson(res, 422, { error: 'Titre invalide' });
        const book = { id: nextId++, title: body.title.trim() };
        books.push(book);
        res.setHeader('Location', `/books/${book.id}`);
        return sendJson(res, 201, book);
      }
      const match = /^\/books\/([^/]+)$/.exec(pathname);
      if (!match) return sendJson(res, 404, { error: 'Route introuvable' });
      if (!/^[1-9]\d*$/.test(match[1])) return sendJson(res, 400, { error: 'ID invalide' });
      const index = books.findIndex(book => book.id === Number(match[1]));
      if (index < 0) return sendJson(res, 404, { error: 'Livre introuvable' });
      if (req.method === 'GET') return sendJson(res, 200, books[index]);
      if (req.method === 'DELETE') { books.splice(index, 1); res.writeHead(204).end(); return; }
      if (req.method === 'PATCH') {
        const body = await readJson(req);
        if (!validTitle(body?.title)) return sendJson(res, 422, { error: 'Titre invalide' });
        books[index] = { ...books[index], title: body.title.trim() };
        return sendJson(res, 200, books[index]);
      }
      res.setHeader('Allow', 'GET, PATCH, DELETE');
      return sendJson(res, 405, { error: 'Méthode non autorisée' });
    } catch (error) {
      return sendJson(res, error.status ?? 500, { error: error.status ? error.message : 'Erreur serveur' });
    }
  });
}

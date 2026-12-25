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

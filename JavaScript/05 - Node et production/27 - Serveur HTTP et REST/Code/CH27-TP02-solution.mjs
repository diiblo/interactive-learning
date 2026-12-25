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

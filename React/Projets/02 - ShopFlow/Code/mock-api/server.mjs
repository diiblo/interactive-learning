import http from 'node:http';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const SEED_PRODUCTS = [
  { id: 1, name: 'Carnet pointillé', category: 'Bureau', description: 'Carnet A5 pour tes idées et tes cours.', priceCents: 1290, stock: 8 },
  { id: 2, name: 'Stylo rechargeable', category: 'Bureau', description: 'Stylo simple pour écrire chaque jour.', priceCents: 450, stock: 12 },
  { id: 3, name: 'Guide JavaScript', category: 'Livres', description: 'Apprendre le langage avec des exercices.', priceCents: 2490, stock: 5 },
  { id: 4, name: 'Tapis de souris', category: 'Accessoires', description: 'Surface de travail confortable.', priceCents: 1590, stock: 4 },
  { id: 5, name: 'Support de téléphone', category: 'Accessoires', description: 'Support stable pour le bureau.', priceCents: 990, stock: 7 },
];

function respond(res, status, data) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  let buffer = '';
  for await (const chunk of req) {
    buffer += chunk.toString();
    if (Buffer.byteLength(buffer) > 16_384) {
      const err = new Error('Corps de requête trop grand'); err.status = 413; throw err;
    }
  }
  try { return JSON.parse(buffer); }
  catch { const err = new Error('JSON invalide'); err.status = 400; throw err; }
}

function validateOrder(body, products) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { error: 'Commande invalide', status: 400 };
  const customer = body.customer;
  if (!customer || typeof customer !== 'object' ||
      typeof customer.name !== 'string' || customer.name.trim().length < 2 || customer.name.length > 80 ||
      typeof customer.email !== 'string' || customer.email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) ||
      typeof customer.address !== 'string' || customer.address.trim().length < 8 || customer.address.length > 300 ||
      body.confirmed !== true) return { error: 'Coordonnées ou confirmation invalides', status: 400 };

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50)
    return { error: 'Panier vide ou trop grand', status: 400 };
  const aggregated = new Map();
  for (const item of body.items) {
    if (!item || !Number.isSafeInteger(item.productId) || !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1 || item.quantity > 99)
      return { error: 'Quantité ou référence invalide', status: 400 };
    aggregated.set(item.productId, (aggregated.get(item.productId) ?? 0) + item.quantity);
  }
  let totalCents = 0;
  let itemCount = 0;
  for (const [id, quantity] of aggregated) {
    const product = products.find(p => p.id === id);
    if (!product) return { error: `Produit ${id} inexistant`, status: 400 };
    if (quantity > product.stock) return { error: `Stock insuffisant pour ${product.name}`, status: 409 };
    totalCents += product.priceCents * quantity;
    itemCount += quantity;
  }
  return { aggregated, totalCents, itemCount };
}

export function createShopServer() {
  const products = structuredClone(SEED_PRODUCTS);
  return http.createServer(async (req, res) => {
    const route = (req.url ?? '').split('?')[0];
    try {
      if (req.method === 'GET' && route === '/api/products') return respond(res, 200, products);
      if (req.method === 'POST' && route === '/api/orders') {
        if (!req.headers['content-type']?.startsWith('application/json'))
          return respond(res, 415, { error: 'Content-Type JSON requis' });
        const body = await readBody(req);
        const result = validateOrder(body, products);
        if (result.error) return respond(res, result.status, { error: result.error });
        // Démonstration mono-processus : vérifier tout avant de modifier le stock.
        for (const [id, quantity] of result.aggregated) {
          const product = products.find(p => p.id === id);
          product.stock -= quantity;
        }
        return respond(res, 201, {
          id: `DEMO-${randomUUID().slice(0, 8)}`,
          totalCents: result.totalCents,
          itemCount: result.itemCount,
          message: 'Commande simulée acceptée (aucun paiement)',
        });
      }
      return respond(res, 404, { error: 'Route inconnue' });
    } catch (err) {
      if (err?.status) return respond(res, err.status, { error: err.message });
      return respond(res, 500, { error: 'Erreur interne de la simulation' });
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createShopServer();
  server.listen(8787, '127.0.0.1', () => console.log('API ShopFlow : http://127.0.0.1:8787'));
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { createShopServer } from './server.mjs';

const valid = { customer: { name: 'Client Demo', email: 'client@example.test', address: '12 rue des Tests' }, confirmed: true,
  items: [{ productId: 1, quantity: 2 }, { productId: 2, quantity: 3 }] };

test('API ShopFlow: catalogue, commande, stock, erreur', async () => {
  const server = createShopServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  const base = `http://127.0.0.1:${address.port}`;
  const post = async body => fetch(base + '/api/orders', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  try {
    const products = await (await fetch(base + '/api/products')).json();
    assert.equal(products.length, 5);
    assert.equal(products[0].priceCents, 1290);
    const bad = await post({ ...valid, customer: { ...valid.customer, email: 'incorrect' } });
    assert.equal(bad.status, 400);
    const fakePrice = await post({ ...valid, priceCents: 1 });
    assert.equal(fakePrice.status, 201);
    const order = await fakePrice.json();
    assert.equal(order.totalCents, 2 * 1290 + 3 * 450);
    assert.equal(order.itemCount, 5);
    const failStock = await post(valid);
    assert.equal(failStock.status, 201); // il reste du stock ; le scénario suivant dépassera sa limite
    const stockFail = await post({ ...valid, items: [{ productId: 1, quantity: 99 }] });
    assert.equal(stockFail.status, 409);
    const empty = await post({ ...valid, items: [] });
    assert.equal(empty.status, 400);
    const unconfirmed = await post({ ...valid, confirmed: false });
    assert.equal(unconfirmed.status, 400);
  } finally { await new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve())); }
});

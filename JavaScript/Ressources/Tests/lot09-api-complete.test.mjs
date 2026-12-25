import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createApp } from '../../05 - Node et production/27 - Serveur HTTP et REST/Code/CH27-TP06-solution.mjs';

test('API finale : validations, codes, et limites', async () => {
  const server = createApp();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const url = `http://127.0.0.1:${server.address().port}`;
  try {
    let response = await fetch(url + '/books', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{' });
    assert.equal(response.status, 400);
    response = await fetch(url + '/books', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title: ' ' }) });
    assert.equal(response.status, 422);
    response = await fetch(url + '/books', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: 'Texte' });
    assert.equal(response.status, 415);
    response = await fetch(url + '/books', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title: 'x'.repeat(17000) }) });
    assert.equal(response.status, 413);
    response = await fetch(url + '/books/1', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: '{}' });
    assert.equal(response.status, 422);
    response = await fetch(url + '/books/1', { method: 'PUT' });
    assert.equal(response.status, 405);
    response = await fetch(url + '/books/abc');
    assert.equal(response.status, 400);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore, handleRequest } from './server.mjs';

async function invoke(method, url, body) {
  const store=invoke.store ?? (invoke.store=createStore());
  const req={ method, url, async *[Symbol.asyncIterator]() {if (body !== undefined) yield JSON.stringify(body);} };
  const result={status:0, body:'', writeHead(status){this.status=status;}, end(text=''){this.body=text;}};
  await handleRequest(req,result,store);
  return result;
}
test('GET liste, filtre, GET introuvable', async()=>{
  const all=await invoke('GET','/api/projects');
  assert.equal(all.status,200); assert.equal(JSON.parse(all.body).length,3);
  const filtered=await invoke('GET','/api/projects?statut=termine');
  assert.equal(JSON.parse(filtered.body).length,1);
  const missing=await invoke('GET','/api/projects/999'); assert.equal(missing.status,404);
});
test('POST validation, PATCH et DELETE 204',async()=>{
  assert.equal((await invoke('POST','/api/projects',{nom:'a',categorie:'UI',statut:'idee'})).status,400);
  const created=await invoke('POST','/api/projects',{nom:'Nouveau projet',categorie:'UI',statut:'idee'});
  assert.equal(created.status,201);
  const id=JSON.parse(created.body).id;
  assert.equal((await invoke('PATCH',`/api/projects/${id}`,{statut:'termine'})).status,200);
  const deleted=await invoke('DELETE',`/api/projects/${id}`);
  assert.equal(deleted.status,204); assert.equal(deleted.body,'');
});

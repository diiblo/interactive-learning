import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { once } from 'node:events';
async function withServer(server, fn) {
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  try { return await fn(base); } finally { await new Promise((resolve,reject)=>server.close(err=>err?reject(err):resolve())); }
}
test('TP 25-01: Inspecter la version de Node',async()=>{
  const m=await import("../../05 - Node et production/25 - Runtime Node et modules/Code/CH25-TP01-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    assert.equal(m.runtimeInfo().runtime,'Node.js');assert.ok(Number.isInteger(m.runtimeInfo().major) && m.runtimeInfo().major>=20);assert.ok(m.runtimeInfo().platform.length>0);
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 25-02: Distinguer API Node et API navigateur',async()=>{
  const m=await import("../../05 - Node et production/25 - Runtime Node et modules/Code/CH25-TP02-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    assert.deepEqual(m.capabilities(),{hasDocument:false,hasWindow:false,hasReadFile:true});
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 25-03: Lire les informations de la machine',async()=>{
  const m=await import("../../05 - Node et production/25 - Runtime Node et modules/Code/CH25-TP03-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    const i=m.machineInfo();assert.ok(i.cpuCount>=1);assert.ok(i.memoryMB>0);assert.equal(typeof i.platform,'string');
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 25-04: Séparer une fonction en module ES',async()=>{
  const m=await import("../../05 - Node et production/25 - Runtime Node et modules/Code/CH25-TP04-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    assert.equal(m.formatDuration(125),'2 h 05 min');assert.equal(m.formatDuration(9),'0 h 09 min');assert.throws(()=>m.formatDuration(-1),RangeError);
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 25-05: Décoder des arguments de lancement',async()=>{
  const m=await import("../../05 - Node et production/25 - Runtime Node et modules/Code/CH25-TP05-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    assert.equal(m.parsePort([]),3000);assert.equal(m.parsePort(['--port=8080']),8080);assert.throws(()=>m.parsePort(['--port=0']));assert.throws(()=>m.parsePort(['--bad']));
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 25-06: Prévoir l’ordre des tâches asynchrones',async()=>{
  const m=await import("../../05 - Node et production/25 - Runtime Node et modules/Code/CH25-TP06-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    assert.deepEqual(await m.executionOrder(),['synchrone','microtâche','timer']);
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 26-01: Construire un chemin portable',async()=>{
  const m=await import("../../05 - Node et production/26 - Fichiers processus et CLI/Code/CH26-TP01-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    assert.ok(m.reportPath('/tmp/work','ventes').endsWith('ventes.json'));assert.throws(()=>m.reportPath('/tmp','../secret'));assert.throws(()=>m.reportPath('/tmp',''));
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 26-02: Écrire et relire une fiche JSON',async()=>{
  const m=await import("../../05 - Node et production/26 - Fichiers processus et CLI/Code/CH26-TP02-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    const f=await m.saveProfile(tmp,{name:'Sam',role:'dev'});assert.deepEqual(JSON.parse(await readFile(f,'utf8')),{name:'Sam',role:'dev'});await assert.rejects(()=>m.saveProfile(tmp,{}));
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 26-03: Lister seulement des fichiers Markdown',async()=>{
  const m=await import("../../05 - Node et production/26 - Fichiers processus et CLI/Code/CH26-TP03-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    await writeFile(path.join(tmp,'a.md'),'a');await writeFile(path.join(tmp,'z.MD'),'z');await writeFile(path.join(tmp,'notes.js'),'x');await mkdir(path.join(tmp,'dossier.md'));assert.deepEqual(await m.listMarkdown(tmp),['a.md','z.MD']);
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 26-04: Analyser un CSV simple',async()=>{
  const m=await import("../../05 - Node et production/26 - Fichiers processus et CLI/Code/CH26-TP04-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    assert.deepEqual(m.csvSummary('produit,prix,quantite\nStylo,2,3\nCahier,4,2'),{lines:2,total:14});assert.throws(()=>m.csvSummary('produit,prix,quantite\nX,-3,1'));assert.throws(()=>m.csvSummary('produit,prix,quantite\nX,,1'));
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 26-05: Décoder les commandes d’un outil CLI',async()=>{
  const m=await import("../../05 - Node et production/26 - Fichiers processus et CLI/Code/CH26-TP05-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    assert.deepEqual(m.parseCommand(['list']),{action:'list'});assert.deepEqual(m.parseCommand(['add','Revoir Node']),{action:'add',title:'Revoir Node'});assert.deepEqual(m.parseCommand(['remove','3']),{action:'remove',id:3});assert.throws(()=>m.parseCommand(['remove','0']));
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 26-06: Produire un rapport depuis une CLI',async()=>{
  const m=await import("../../05 - Node et production/26 - Fichiers processus et CLI/Code/CH26-TP06-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    const r=await m.writeReport(tmp,[{done:true},{done:false},{done:false}],{REPORT_NAME:'suivi'});assert.deepEqual(r.summary,{count:3,completed:1,remaining:2});assert.deepEqual(JSON.parse(await readFile(r.file,'utf8')),r.summary);await assert.rejects(()=>m.writeReport(tmp,[],{REPORT_NAME:'../secret'}));
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 27-01: Répondre avec un serveur HTTP',async()=>{
  const m=await import("../../05 - Node et production/27 - Serveur HTTP et REST/Code/CH27-TP01-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    await withServer(m.createApp(),async url=>{let r=await fetch(url+'/');assert.equal(r.status,200);assert.equal(await r.text(),'Bonjour Node');r=await fetch(url+'/absent');assert.equal(r.status,404);});
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 27-02: Renvoyer du JSON avec les bons statuts',async()=>{
  const m=await import("../../05 - Node et production/27 - Serveur HTTP et REST/Code/CH27-TP02-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    await withServer(m.createApp(),async url=>{let r=await fetch(url+'/health');assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/application\/json/);assert.deepEqual(await r.json(),{status:'ok'});r=await fetch(url+'/health',{method:'POST'});assert.equal(r.status,405);assert.equal(r.headers.get('allow'),'GET');});
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 27-03: Créer des routes de lecture REST',async()=>{
  const m=await import("../../05 - Node et production/27 - Serveur HTTP et REST/Code/CH27-TP03-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    await withServer(m.createApp(),async url=>{let r=await fetch(url+'/books');assert.equal((await r.json()).length,2);r=await fetch(url+'/books?search=Node');assert.equal((await r.json()).length,1);r=await fetch(url+'/books/2');assert.equal((await r.json()).id,2);r=await fetch(url+'/books/999');assert.equal(r.status,404);r=await fetch(url+'/books/x');assert.equal(r.status,400);});
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 27-04: Accepter une création POST validée',async()=>{
  const m=await import("../../05 - Node et production/27 - Serveur HTTP et REST/Code/CH27-TP04-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    await withServer(m.createApp(),async url=>{let r=await fetch(url+'/books',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({title:'API Node'})});assert.equal(r.status,201);assert.equal(r.headers.get('location'),'/books/1');r=await fetch(url+'/books',{method:'POST',headers:{'content-type':'application/json'},body:'{'});assert.equal(r.status,400);r=await fetch(url+'/books',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});assert.equal(r.status,422);r=await fetch(url+'/books',{method:'POST',headers:{'content-type':'text/plain'},body:'test'});assert.equal(r.status,415);});
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 27-05: Modifier et supprimer une ressource',async()=>{
  const m=await import("../../05 - Node et production/27 - Serveur HTTP et REST/Code/CH27-TP05-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    await withServer(m.createApp(),async url=>{let r=await fetch(url+'/books/1',{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({title:'Nouveau'})});assert.equal(r.status,200);assert.equal((await r.json()).title,'Nouveau');r=await fetch(url+'/books/1',{method:'DELETE'});assert.equal(r.status,204);assert.equal(await r.text(),'');r=await fetch(url+'/books/1',{method:'DELETE'});assert.equal(r.status,404);});
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 27-06: Construire une mini-API REST de livres',async()=>{
  const m=await import("../../05 - Node et production/27 - Serveur HTTP et REST/Code/CH27-TP06-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot09-'));
  try {
    await withServer(m.createApp(),async url=>{let r=await fetch(url+'/health');assert.equal((await r.json()).status,'ok');r=await fetch(url+'/books');assert.equal((await r.json()).length,1);r=await fetch(url+'/books',{method:'POST',headers:{'content-type':'application/json'},body:'{"title":"Nouveau livre"}'});assert.equal(r.status,201);const book=await r.json();r=await fetch(url+'/books/'+book.id,{method:'PATCH',headers:{'content-type':'application/json'},body:'{"title":"Titre final"}'});assert.equal((await r.json()).title,'Titre final');r=await fetch(url+'/books/'+book.id,{method:'DELETE'});assert.equal(r.status,204);r=await fetch(url+'/books/'+book.id);assert.equal(r.status,404);});
  } finally { await rm(tmp,{recursive:true,force:true}); }
});

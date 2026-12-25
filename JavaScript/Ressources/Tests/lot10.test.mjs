import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp,rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
test('TP 28-01 — Créer une base SQLite en mémoire', async () => {
  const m=await import("../../05 - Node et production/28 - SQLite et validation/Code/CH28-TP01-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    const db=m.createLibrary(); try { assert.equal(db.prepare('PRAGMA foreign_keys').get().foreign_keys,1);assert.equal(db.prepare("SELECT count(*) AS n FROM sqlite_master WHERE type='table' AND name='books'").get().n,1);assert.throws(()=>db.prepare('INSERT INTO books(title, stock) VALUES (?,?)').run('',2)); } finally { db.close(); }
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 28-02 — Valider un livre côté serveur', async () => {
  const m=await import("../../05 - Node et production/28 - SQLite et validation/Code/CH28-TP02-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    assert.deepEqual(m.validateBook({title:'  Dune ',author:' Herbert ',stock:3}),{title:'Dune',author:'Herbert',stock:3});assert.throws(()=>m.validateBook({title:'A',author:'Paul',stock:2}));assert.throws(()=>m.validateBook({title:'Titre',author:'Auteur',stock:-1}));assert.throws(()=>m.validateBook({title:'Titre',author:'Auteur',stock:'2'}));
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 28-03 — Insérer et consulter avec des requêtes préparées', async () => {
  const m=await import("../../05 - Node et production/28 - SQLite et validation/Code/CH28-TP03-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(':memory:');try {db.exec('CREATE TABLE books(id INTEGER PRIMARY KEY,title TEXT NOT NULL)');const store=m.createBookStore(db);const id=store.addBook("L'histoire de l'eau");assert.equal(store.findBook(id).title,"L'histoire de l'eau");assert.equal(store.findBook(999),null);assert.throws(()=>store.addBook('  '));}finally{db.close();}
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 28-04 — Transférer un stock avec une transaction', async () => {
  const m=await import("../../05 - Node et production/28 - SQLite et validation/Code/CH28-TP04-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(':memory:');try {db.exec("CREATE TABLE books(id INTEGER PRIMARY KEY,stock INTEGER NOT NULL CHECK(stock>=0));INSERT INTO books VALUES (1,5),(2,3)");assert.equal(m.transferStock(db,1,2,4),true);assert.deepEqual(db.prepare('SELECT stock FROM books ORDER BY id').all().map(x=>x.stock),[1,7]);assert.throws(()=>m.transferStock(db,1,2,3));assert.deepEqual(db.prepare('SELECT stock FROM books ORDER BY id').all().map(x=>x.stock),[1,7]);}finally{db.close();}
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 28-05 — Rechercher et paginer les livres', async () => {
  const m=await import("../../05 - Node et production/28 - SQLite et validation/Code/CH28-TP05-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(':memory:');try {db.exec("CREATE TABLE books(id INTEGER PRIMARY KEY,title TEXT);INSERT INTO books VALUES (1,'Dune'),(2,'Dunes'),(3,'Mer'),(4,'100% Nature')");assert.deepEqual(m.searchBooks(db,{query:'dun',limit:1,offset:1}).map(b=>b.title),['Dunes']);assert.equal(m.searchBooks(db,{query:'%'}).length,1);assert.throws(()=>m.searchBooks(db,{limit:0}));}finally{db.close();}
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 28-06 — Conserver les données après redémarrage', async () => {
  const m=await import("../../05 - Node et production/28 - SQLite et validation/Code/CH28-TP06-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    const file=path.join(tmp,'catalog.sqlite');let db=m.openCatalog(file);db.add('Dune',2);db.close();db=m.openCatalog(file);try {assert.equal(db.list()[0].title,'Dune');assert.throws(()=>db.add('Bug',-1));}finally{db.close();}
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 29-01 — Calculer un total testable', async () => {
  const m=await import("../../05 - Node et production/29 - Tests et securite/Code/CH29-TP01-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    assert.equal(m.cartTotal([{priceCents:199,quantity:2},{priceCents:100,quantity:1}]),498);assert.equal(m.cartTotal([]),0);assert.throws(()=>m.cartTotal([{priceCents:1.5,quantity:1}]));assert.throws(()=>m.cartTotal([{priceCents:100,quantity:-2}]));
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 29-02 — Tester un service avec injection de dépendances', async () => {
  const m=await import("../../05 - Node et production/29 - Tests et securite/Code/CH29-TP02-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    const saved=[];const service=m.createTaskService({add:s=>{saved.push(s);return 7},list:()=>saved});assert.equal(service.create('  Audit '),7);assert.deepEqual(service.list(),['Audit']);assert.throws(()=>service.create(' '));
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 29-03 — Limiter un corps JSON reçu en HTTP', async () => {
  const m=await import("../../05 - Node et production/29 - Tests et securite/Code/CH29-TP03-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    const {Readable}=await import('node:stream');assert.deepEqual(await m.readJson(Readable.from(['{"ok":true}'])),{ok:true});await assert.rejects(()=>m.readJson(Readable.from(['{'])),e=>e.status===400);await assert.rejects(()=>m.readJson(Readable.from(['123456']),3),e=>e.status===413);
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 29-04 — Générer des sessions non prévisibles', async () => {
  const m=await import("../../05 - Node et production/29 - Tests et securite/Code/CH29-TP04-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    let time=100;const s=m.createSessionStore({now:()=>time,ttlMs:1000});const a=s.create(1),b=s.create(2);assert.notEqual(a,b);assert.ok(a.length>=64);assert.equal(s.get(a),1);s.revoke(b);assert.equal(s.get(b),null);time=1100;assert.equal(s.get(a),null);
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 29-05 — Autoriser les opérations sur un projet', async () => {
  const m=await import("../../05 - Node et production/29 - Tests et securite/Code/CH29-TP05-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    const p={ownerId:1,memberIds:[2]};assert.equal(m.canAccessProject({id:1},p,'delete'),true);assert.equal(m.canAccessProject({id:2},p,'read'),true);assert.equal(m.canAccessProject({id:2},p,'write'),false);assert.equal(m.canAccessProject({id:3},p,'read'),false);
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 29-06 — Limiter une série de requêtes', async () => {
  const m=await import("../../05 - Node et production/29 - Tests et securite/Code/CH29-TP06-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    let time=0;const l=m.createRateLimiter({limit:2,windowMs:100,now:()=>time});assert.equal(l.allow('a'),true);assert.equal(l.allow('a'),true);assert.equal(l.allow('a'),false);assert.equal(l.allow('b'),true);time=100;assert.equal(l.allow('a'),true);
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 30-01 — Créer un index pour une recherche fréquente', async () => {
  const m=await import("../../05 - Node et production/30 - Production et CI-CD/Code/CH30-TP01-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(':memory:');try{db.exec("CREATE TABLE tasks(id INTEGER PRIMARY KEY,status TEXT);INSERT INTO tasks(status) VALUES ('todo'),('done')");assert.equal(m.addSearchIndex(db),true);assert.equal(db.prepare('SELECT COUNT(*) AS n FROM tasks WHERE status=?').get('done').n,1);}finally{db.close();}
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 30-02 — Mettre en cache avec une capacité bornée', async () => {
  const m=await import("../../05 - Node et production/30 - Production et CI-CD/Code/CH30-TP02-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    const c=m.createLruCache(2);c.set('a',1);c.set('b',2);assert.equal(c.get('a'),1);c.set('c',3);assert.equal(c.get('b'),undefined);assert.equal(c.get('a'),1);assert.equal(c.delete('c'),true);assert.equal(c.size(),1);
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 30-03 — Valider la configuration de production', async () => {
  const m=await import("../../05 - Node et production/30 - Production et CI-CD/Code/CH30-TP03-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    assert.equal(m.loadConfig({}).port,3000);assert.equal(m.loadConfig({PORT:'8080'}).port,8080);assert.throws(()=>m.loadConfig({PORT:'0'}));assert.throws(()=>m.loadConfig({PORT:'abc'}));assert.throws(()=>m.loadConfig({NODE_ENV:'secret'}));
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 30-04 — Fermer proprement un service', async () => {
  const m=await import("../../05 - Node et production/30 - Production et CI-CD/Code/CH30-TP04-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    const calls=[];const server={close(cb){calls.push('server');cb();}};await m.shutdown(server,async()=>calls.push('db'));assert.deepEqual(calls,['server','db']);
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 30-05 — Distinguer disponibilité et préparation', async () => {
  const m=await import("../../05 - Node et production/30 - Production et CI-CD/Code/CH30-TP05-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    assert.deepEqual(m.healthStatus({databaseReady:true}),{status:200,body:{ready:true}});assert.equal(m.healthStatus({databaseReady:false}).status,503);assert.equal(m.healthStatus({databaseReady:true,shuttingDown:true}).status,503);
  } finally { await rm(tmp,{recursive:true,force:true}); }
});
test('TP 30-06 — Automatiser les critères de publication', async () => {
  const m=await import("../../05 - Node et production/30 - Production et CI-CD/Code/CH30-TP06-solution.mjs");
  const tmp=await mkdtemp(path.join(os.tmpdir(),'jslot10-'));
  try {
    assert.deepEqual(m.evaluateRelease({tests:true,security:true,backup:true,configuration:true}),{ready:true,missing:[]});assert.deepEqual(m.evaluateRelease({tests:true}),{ready:false,missing:['security','backup','configuration']});
  } finally { await rm(tmp,{recursive:true,force:true}); }
});

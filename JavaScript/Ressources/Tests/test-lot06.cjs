const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
const root=path.resolve(__dirname,'../..');
const chapter=path.join(root,'03 - Asynchronisme et API');
const dirs={16:'16 - Erreurs et annulation',17:'17 - CRUD REST',18:'18 - npm Vite et architecture'};
function code(ch,i,kind='solution'){return path.join(chapter,dirs[ch],'Code',`CH${ch}-TP${String(i).padStart(2,'0')}-${kind}.js`);}
for(const ch of [16,17,18])for(let i=1;i<=6;i++){
 test(`fichiers chapitre ${ch} TP ${i}`,()=>{
  for(const kind of ['depart','solution']){
   const file=code(ch,i,kind);
   assert.ok(fs.existsSync(file),file);
   const r=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
   assert.equal(r.status,0,r.stderr);
  }
 });
}
test('validation serveur et contrat REST complet',async()=>{
 const {createBookServer}=await import(pathToFileURL(path.join(root,'Projets/02 - BookShelf/Solution/api/server.mjs')).href);
 const srv=createBookServer({vaultRoot:root});
 await new Promise(resolve=>srv.listen(0,'127.0.0.1',resolve));
 const base=`http://127.0.0.1:${srv.address().port}`;
 const json=(method,payload)=>({method,headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
 try{
   let r=await fetch(base+'/api/livres');assert.equal(r.status,200);assert.equal((await r.json()).length,3);
   r=await fetch(base+'/api/livres',json('POST',{titre:' ',auteur:'A',annee:2022,statut:'a-lire'}));assert.equal(r.status,400);
   r=await fetch(base+'/api/livres',json('POST',{titre:'Nouveau',auteur:'Ada',annee:2022,statut:'a-lire'}));assert.equal(r.status,201);
   const livre=await r.json();assert.ok(livre.id>3);
   r=await fetch(base+`/api/livres/${livre.id}`,json('PATCH',{statut:'termine'}));assert.equal(r.status,200);assert.equal((await r.json()).titre,'Nouveau');
   r=await fetch(base+`/api/livres/${livre.id}`,json('PUT',{titre:'Remplacé',auteur:'Ada',annee:2024,statut:'en-cours'}));assert.equal(r.status,200);assert.equal((await r.json()).titre,'Remplacé');
   r=await fetch(base+`/api/livres/${livre.id}`,{method:'DELETE'});assert.equal(r.status,204);assert.equal(await r.text(),'');
   r=await fetch(base+`/api/livres/${livre.id}`);assert.equal(r.status,404);
   r=await fetch(base+'/api/livres?q=java');assert.equal(r.status,200);assert.ok((await r.json()).length>=1);
   r=await fetch(base+'/api/livres',{method:'POST',body:'{invalid',headers:{'Content-Type':'application/json'}});assert.equal(r.status,400);
   r=await fetch(base+'/api/livres',{headers:{Origin:'https://outside.example'}});assert.equal(r.status,403);
 }finally {await new Promise(resolve=>srv.close(resolve));}
});
test('annulation d’une requête longue',async()=>{
 const {createBookServer}=await import(pathToFileURL(path.join(root,'Projets/02 - BookShelf/Solution/api/server.mjs')).href);
 const srv=createBookServer();await new Promise(resolve=>srv.listen(0,'127.0.0.1',resolve));
 try {
  const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),20);
  await assert.rejects(fetch(`http://127.0.0.1:${srv.address().port}/api/slow?ms=400`,{signal:ctrl.signal}),e=>e.name==='AbortError');
  clearTimeout(timer);
 }finally{await new Promise(resolve=>srv.close(resolve));}
});
test('fonctions métier filtrage et validation',async()=>{
 const {filtrerEtTrier,verifierFormulaire}=await import(pathToFileURL(path.join(root,'Projets/02 - BookShelf/Solution/client/src/state.js')).href);
 assert.deepEqual(filtrerEtTrier([{titre:'Z',auteur:'Ada'},{titre:'A',auteur:'Bob'}]).map(l=>l.titre),['A','Z']);
 assert.equal(filtrerEtTrier([{titre:'JAVASCRIPT',auteur:'Ada'}],'java').length,1);
 assert.ok(verifierFormulaire({titre:'',auteur:'A',annee:2024}));
 assert.equal(verifierFormulaire({titre:'JS',auteur:'A',annee:2024}),null);
});
test('exemple TP 18-05 : node:test',()=>{
 const p=path.join(chapter,dirs[18],'Code','CH18-TP05-test.mjs');
 const r=spawnSync(process.execPath,['--test',p],{encoding:'utf8'});
 assert.equal(r.status,0,r.stderr);
});

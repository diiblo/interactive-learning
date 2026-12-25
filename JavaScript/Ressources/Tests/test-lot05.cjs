// Exécuter : node Ressources/Tests/test-lot05.cjs
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { spawnSync } = require('node:child_process');
const BASE = path.resolve(__dirname, '../..');
const PART = '03 - Asynchronisme et API';
const NAMES = {13:'13 - Event Loop et timers',14:'14 - Promises et async-await',15:'15 - HTTP JSON et Fetch'};
let verifs = 0;
function controle(condition, message) { assert.ok(condition, message);verifs++; }
function charger(ch,i) {return require(path.join(BASE,PART,NAMES[ch],'Code',`CH${ch}-TP${String(i).padStart(2,'0')}-solution.js`));}
async function main(){
  for (const ch of [13,14,15]) for (let i=1;i<=6;i++) {
    const pre=`CH${ch}-TP${String(i).padStart(2,'0')}`;
    const dir=path.join(BASE,PART,NAMES[ch],'Code');
    for(const suffix of ['-depart.js','-solution.js']) {
      const file=path.join(dir,pre+suffix);
      controle(fs.existsSync(file),`${file} absent`);
      const p=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
      controle(p.status===0,`Syntaxe incorrecte ${file}: ${p.stderr}`);
    }
  }
  const ch13={}; for(let i=1;i<=6;i++)ch13[i]=charger(13,i);
  assert.deepEqual(ch13[1].trace(),['debut','calcul','fin']);verifs++;
  assert.deepEqual(await ch13[2].ordonner(),['debut','fin','timer']);verifs++;
  let n=0; ch13[3].notifier(()=>n++,10)();await new Promise(r=>setTimeout(r,20));controle(n===0,'Annulation');
  assert.deepEqual(await ch13[4].compterJusqua(3,2),[1,2,3]);verifs++;
  await assert.rejects(ch13[4].compterJusqua(0),/invalide/);verifs++;
  assert.deepEqual(await ch13[5].scenario(),['synchrone','micro-1','micro-2','timer']);verifs++;
  let c=0;const rappel=ch13[6].creerRappel(()=>c++);rappel.programmer(50);rappel.programmer(5);await new Promise(r=>setTimeout(r,70));controle(c===1,'Rappel unique');
  const ch14={}; for(let i=1;i<=6;i++)ch14[i]=charger(14,i);
  controle(await ch14[1].prixApresRemise(100,20)===80,'Remise');
  await assert.rejects(ch14[1].prixApresRemise(10,-1));verifs++;
  await assert.rejects(ch14[2].chargerCategorie(''));verifs++;
  controle((await ch14[2].chargerCategorie('lib')).nom==='LIB','Catégorie');
  controle(await ch14[3].facture(10,20)===15,'Facture');
  controle((await ch14[4].simulerLivraison('Livre',1)).etat==='livré','Livraison');
  await assert.rejects(ch14[4].simulerLivraison(' ',0));verifs++;
  controle(await ch14[5].totalPanier([1,2],async id=>id*2)===6,'Total');
  const bilan=await ch14[6].bilanChargements([Promise.resolve('ok'),Promise.reject(new Error('non'))]);
  controle(bilan.succes===1&&bilan.echecs===1&&bilan.valeurs[0]==='ok','Bilan');
  const api=require('./api-lot05.cjs');
  await new Promise((resolve,reject)=>{api.serveur.once('error',reject);api.serveur.listen(5605,'127.0.0.1',resolve);});
  try {
    const ch15={}; for(let i=1;i<=5;i++)ch15[i]=charger(15,i);
    const livres=await ch15[1].lireLivres();controle(livres.length===3,'3 livres');
    controle((await ch15[2].rechercherLivres('java')).length===1,'Filtre');
    await assert.rejects(ch15[3].lireLivre(999),/introuvable/);verifs++;
    controle((await ch15[3].lireLivre(1)).id===1,'Détail');
    controle(typeof(await ch15[4].chargerRessource('/api/message'))==='string','Texte');
    controle(Array.isArray(await ch15[4].chargerRessource('/api/livres')),'JSON');
    controle((await ch15[5].envoyerBrouillon('Essai')).titre==='Essai','POST');
    await assert.rejects(ch15[5].envoyerBrouillon(''));verifs++;
  } finally {await new Promise(resolve=>api.serveur.close(resolve));}
  console.log(`Lot 05 OK : ${verifs} contrôles et ${18} fichiers solutions analysés.`);
}
main().catch(error=>{console.error(error);process.exitCode=1;});

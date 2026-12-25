const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const {pathToFileURL}=require('node:url');const cp=require('node:child_process');
const BASE=path.resolve(__dirname,'../..');let nb=0;let fichiers=0;
function ok(cond,msg){assert.ok(cond,msg);nb++;}
function run(){for(let chapitre=10;chapitre<=12;chapitre++){
const dossiers={10:'02 - Navigateur et DOM/10 - Validation et stockage',11:'02 - Navigateur et DOM/11 - Modules ES',12:'02 - Navigateur et DOM/12 - Application interactive'};
const dir=path.join(BASE,dossiers[chapitre],'Code');for(let i=1;i<=6;i++){
const pre=`CH${chapitre}-TP${String(i).padStart(2,'0')}`;
for(const suffix of ['-depart.js','-solution.js']){const p=path.join(dir,pre+suffix);ok(fs.existsSync(p),'Fichier manquant '+p);const result=cp.spawnSync(process.execPath,['--check',p],{encoding:'utf8'});ok(result.status===0,`Syntaxe invalide ${p}: ${result.stderr}`);fichiers++;}
for(const suffix of ['-index.html','-corrige.html'])ok(fs.existsSync(path.join(dir,pre+suffix)),pre+suffix+' absent');
}}}
async function test(){run();const model=path.join(BASE,'Projets/01 - TaskLite/Solution/src/modele.mjs');const m=await import(pathToFileURL(model).href);
const base=[];const a=m.nouvelleTache(base,'Apprendre JS','normale');ok(base.length===0,'La source est mutée');ok(a.length===1 && a[0].id===1,'Ajout');
const b=m.nouvelleTache(a,'Tester mon code','haute');ok(b[1].id===2,'Identifiant incrémenté');ok(b[1].priorite==='haute','Priorité');
const c=m.basculer(b,1);ok(c[0].faite && !b[0].faite,'Bascule immuable');
const d=m.changerTitre(c,1,'Réviser DOM');ok(d[0].titre==='Réviser DOM'&&d[0].faite,'Édition conserve l’état');
const e=m.supprimer(d,2);ok(e.length===1&&d.length===2,'Suppression immuable');
ok(m.selectionner(d,'faites','DOM').length===1,'Recherche + filtre');ok(m.selectionner(d,'actives','DOM').length===0,'Recherche + filtre 2');
for(const t of ['', '  ','ab','x'.repeat(81)]){assert.throws(()=>m.nouvelleTache([],t));nb++;}
assert.throws(()=>m.nouvelleTache([],'Valide','inconnue'));nb++;
ok(!m.estTacheValide({id:1,titre:'OK',faite:false,priorite:'normale'}),'Titre invalide chargé');
ok(m.estTacheValide({id:1,titre:'Valide',faite:false,priorite:'normale'}),'Objet valide chargé');
for(let c=10;c<=12;c++){const dir=path.join(BASE,({10:'02 - Navigateur et DOM/10 - Validation et stockage',11:'02 - Navigateur et DOM/11 - Modules ES',12:'02 - Navigateur et DOM/12 - Application interactive'})[c]);ok(fs.existsSync(path.join(dir,'01 - Cours.md')),'Cours absent');}
console.log(`Lot 04 : ${nb} vérifications réussies, ${fichiers} scripts d'ateliers contrôlés.`);}
test().catch(e=>{console.error(e);process.exitCode=1;});

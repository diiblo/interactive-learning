// Lot 03 — Node pour CH07 et syntaxe pour les scripts du navigateur.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const base = path.join(__dirname, '..', '..', '02 - Navigateur et DOM');
const dirs = { 7:'07 - Methodes de tableaux',8:'08 - Manipuler le DOM',9:'09 - Evenements et formulaires' };
let checks = 0;
function code(ch,tp) { return fs.readFileSync(path.join(base, dirs[ch], 'Code', `CH${String(ch).padStart(2,'0')}-TP${String(tp).padStart(2,'0')}-solution.js`), 'utf8'); }
function run(ch,tp) { const logs=[];const context=vm.createContext({ console: { log: (...x)=>logs.push(x.join(' ')) } });vm.runInContext(code(ch,tp),context,{timeout:1200});return {logs,context}; }
function eq(a,b,msg) { assert.equal(a,b,msg);checks++; }
function ok(v,msg) { assert.ok(v,msg);checks++; }
for (let ch=7;ch<=9;ch++) for (let tp=1;tp<=6;tp++) {
  const source = code(ch,tp);
  new vm.Script(source, {filename:`CH${ch}-TP${tp}`});
  checks++;
  if(ch===7)ok(run(ch,tp).logs.length>0, 'un résultat doit être affiché');
}
let r;
r=run(7,1);eq(vm.runInContext('prixTTC.join(",")',r.context),'14.399999999999999,30,48');eq(vm.runInContext('prixHT.join(",")',r.context),'12,25,40');
r=run(7,2);eq(vm.runInContext('faibles.map(p=>p.nom).join(",")',r.context),'Cahier,Gomme');eq(vm.runInContext('produits.length',r.context),4);
r=run(7,3);eq(vm.runInContext('trouverProduit(2).nom',r.context),'Cahier');eq(vm.runInContext('trouverProduit(99)',r.context),null);eq(vm.runInContext('rupture',r.context),true);
r=run(7,4);eq(vm.runInContext('totalPanier(panier)',r.context),21);eq(vm.runInContext('totalPanier([])',r.context),0);
r=run(7,5);eq(vm.runInContext('produit.prix',r.context),30);eq(vm.runInContext('promo.prix',r.context),27);
r=run(7,6);eq(vm.runInContext('resultat.disponibles.length',r.context),3);eq(vm.runInContext('resultat.valeur',r.context),75);eq(vm.runInContext('produits[0].prix',r.context),2);eq(vm.runInContext('rapport([]).valeur',r.context),0);
console.log(`OK — lot 03 : ${checks} vérifications ; les 12 scripts DOM nécessitent un test navigateur.`);

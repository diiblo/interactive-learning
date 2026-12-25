// Lot 02 — exécution des 18 corrigés et tests de cas limites, sans npm.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const base = join(__dirname, '..', '..', '01 - Fondamentaux');
const dirs = {
  4: '04 - Boucles et repetitions',
  5: '05 - Fonctions et callbacks',
  6: '06 - Tableaux et objets',
};
let checks = 0;
function run(ch, tp) {
  const source = readFileSync(join(base, dirs[ch], 'Code', `CH${String(ch).padStart(2,'0')}-TP${String(tp).padStart(2,'0')}-solution.js`), 'utf8');
  const messages = [];
  const context = vm.createContext({ console: { log: (...args) => messages.push(args.join(' ')) } });
  vm.runInContext(source, context, { timeout: 1500 });
  return { source, messages, context };
}
function ok(test, message) { assert.ok(test, message); checks++; }
function eq(actual, expected, message) { assert.equal(actual, expected, message); checks++; }
for (const ch of [4,5,6]) for (let tp=1;tp<=6;tp++) {
  const res=run(ch,tp);
  ok(res.messages.length > 0, `CH${ch} TP${tp} doit afficher un résultat`);
}
let r;
r=run(4,1); eq(r.messages.length, 10); eq(r.messages[0], '1'); eq(r.messages[9], '10');
r=run(4,2); eq(r.messages[0], '7 x 1 = 7'); eq(r.messages[9], '7 x 10 = 70');
r=run(4,3); eq(r.messages[0], 'Somme des pairs : 110');
r=run(4,4); eq(r.messages[0], 'Objectif atteint en 7 mois : 525 €');
r=run(4,5); eq(r.messages[0], '29 est premier');
r=run(4,6); eq(r.messages[0], 'Commandes : 30'); eq(r.messages[2], 'Remises appliquées : 6');
r=run(5,1); eq(vm.runInContext('saluer("Nora")',r.context),'Bonjour Nora !');
r=run(5,2); eq(vm.runInContext('prixApresRemise(80,.25)',r.context),60);
ok(vm.runInContext('(()=>{try{prixApresRemise(-1, .1);return false}catch(e){return e.name==="RangeError"}})()',r.context));
r=run(5,3); eq(vm.runInContext('fraisLivraison(60)',r.context),0);
r=run(5,4); eq(vm.runInContext('montantTTC(50)',r.context),60);
r=run(5,5); eq(vm.runInContext('executerOperation(3,4,multiplication)',r.context),12);
r=run(5,6); ok(Math.abs(vm.runInContext('totalDevis(35,3,.1)',r.context) - 113.4) < 1e-8);
ok(vm.runInContext('(()=>{try{totalDevis(35,1.5,.1);return false}catch(e){return e.name==="RangeError"}})()',r.context));
r=run(6,1); eq(r.messages[0],'Longueur : 3');
r=run(6,2); eq(r.messages[1],'Moyenne : 8.33 €');
r=run(6,3); eq(r.messages[2],'Stock : 2');
r=run(6,4); eq(r.messages[0],'Produit : Souris');
r=run(6,5); eq(r.messages[2],'Stock final : 3');
r=run(6,6); eq(r.messages[3],'Valeur du stock : 40.00 €');
// Tester réellement les états en fin de correction : vente impossible -> aucune modification.
r=run(6,6);
eq(vm.runInContext('valeurStock([])',r.context),0);
eq(vm.runInContext('vendre(inventaire, 3, 99)',r.context),false);
eq(vm.runInContext('vendre(inventaire, 1, 0)',r.context),false);
eq(vm.runInContext('vendre(inventaire, 22, 1)',r.context),false);
eq(vm.runInContext('inventaire[0].stock',r.context),7);
console.log(`OK — 18 solutions exécutées, ${checks} contrôles réussis.`);

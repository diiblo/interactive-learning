'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

const racine = path.join(__dirname, '..', '..');

test('TP 19-01 — Comprendre la portee lexicale', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "19 - Scope closures et this/Code/CH19-TP01-solution.js"));
  assert.equal(s.creerEtiquette('DEV')('Mina'),'DEV : Mina');
  assert.equal(s.creerEtiquette('QA')('Mina'),'QA : Mina');
  const f=s.creerEtiquette('A'); assert.equal(f('x'),'A : x');
});

test('TP 19-02 — Creer un compteur prive', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "19 - Scope closures et this/Code/CH19-TP02-solution.js"));
  const a=s.creerCompteur(10,2), b=s.creerCompteur(0,1);
  assert.equal(a.incrementer(),12); assert.equal(a.decrementer(),10);
  assert.equal(b.valeur(),0); assert.equal(a.reinitialiser(),10);
  assert.throws(()=>s.creerCompteur(0,0),RangeError);
});

test('TP 19-03 — Capturer le bon indice dans une boucle', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "19 - Scope closures et this/Code/CH19-TP03-solution.js"));
  const titres=['A','B','C'], actions=s.fabriquerActions(titres);
  assert.deepEqual(actions.map(f=>f()),[{index:0,titre:'A'},{index:1,titre:'B'},{index:2,titre:'C'}]);
  assert.deepEqual(titres,['A','B','C']);assert.deepEqual(s.fabriquerActions([]),[]);
});

test('TP 19-04 — Comprendre this et bind', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "19 - Scope closures et this/Code/CH19-TP04-solution.js"));
  const c=s.creerCarte('Lina','dev');
  assert.equal(c.presentation(),'Lina — dev');
  const f=c.obtenirPresentation();assert.equal(f(),'Lina — dev');
  assert.equal(s.creerCarte('Noa','QA').presentation(),'Noa — QA');
});

test('TP 19-05 — Pratiquer call apply et bind', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "19 - Scope closures et this/Code/CH19-TP05-solution.js"));
  assert.deepEqual(s.comparaisonTaxe(10,2),{call:24,apply:24,bind:24});
  assert.deepEqual(s.comparaisonTaxe(0,0),{call:0,apply:0,bind:0});
  assert.throws(()=>s.comparaisonTaxe(-1,2),RangeError);
});

test('TP 19-06 — Construire un limiteur en closure', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "19 - Scope closures et this/Code/CH19-TP06-solution.js"));
  const l=s.creerLimiteur(2);
  assert.equal(l.executer(x=>x*2,3),6);assert.equal(l.restant(),1);
  assert.throws(()=>l.executer(()=>{throw Error('échec');}),/échec/);assert.equal(l.restant(),1);
  assert.equal(l.executer(x=>x+1,3),4);assert.throws(()=>l.executer(()=>1),/Quota/);
  l.reinitialiser();assert.equal(l.restant(),2);assert.throws(()=>s.creerLimiteur(0),RangeError);
});

test('TP 20-01 — Partager une methode via prototype', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "20 - Prototypes classes et heritage/Code/CH20-TP01-solution.js"));
  const a=new s.Produit('Stylo',2),b=new s.Produit('Classeur',3);
  assert.equal(a.description(),'Stylo : 2.00 €');
  assert.equal(a.description,b.description);
  assert.equal(b.description(),'Classeur : 3.00 €');assert.throws(()=>new s.Produit(' ',2),RangeError);
});

test('TP 20-02 — Construire une delegation avec Object.create', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "20 - Prototypes classes et heritage/Code/CH20-TP02-solution.js"));
  const a=s.creerEmploye('Zoé');assert.equal(a.saluer(),'Bonjour Zoé');
  assert.equal(Object.getPrototypeOf(a),s.personnePrototype);
  assert.equal(Object.hasOwn(a,'nom'),true);assert.equal(Object.hasOwn(a,'saluer'),false);
  assert.equal(Object.hasOwn(s.personnePrototype,'nom'),false);
});

test('TP 20-03 — Modeliser un livre avec class', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "20 - Prototypes classes et heritage/Code/CH20-TP03-solution.js"));
  const l=new s.Livre(' Dune ',' Herbert ');
  assert.equal(l.decrire(),'Dune — Herbert');assert.equal(l.identite,'Dune (Herbert)');
  assert.throws(()=>new s.Livre('','A'),TypeError);
});

test('TP 20-04 — Encapsuler un solde avec champ prive', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "20 - Prototypes classes et heritage/Code/CH20-TP04-solution.js"));
  const c=new s.Compte(20);assert.equal(c.debiter(5),15);
  assert.equal(c.crediter(2),17);assert.throws(()=>c.debiter(100),RangeError);
  assert.equal(c.solde,17);assert.equal(Object.hasOwn(c,'#solde'),false);
  assert.throws(()=>c.crediter(-3),RangeError);
});

test('TP 20-05 — Heriter et personnaliser une methode', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "20 - Prototypes classes et heritage/Code/CH20-TP05-solution.js"));
  const admin=new s.Administrateur('Sam','audit');
  assert.equal(admin.decrire(),'Sam [admin : audit]');
  assert.equal(new s.Utilisateur('Nia').decrire(),'Nia');
  assert.equal(admin instanceof s.Utilisateur,true);
  assert.throws(()=>new s.Administrateur('Sam',''),TypeError);
});

test('TP 20-06 — Construire un panier encapsule', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "20 - Prototypes classes et heritage/Code/CH20-TP06-solution.js"));
  const p=new s.Panier();p.ajouter('a',250,2);p.ajouter('a',250,1);p.ajouter('b',100,2);
  assert.equal(p.totalCentimes,950);let l=p.lignes;l[0].quantite=999;
  assert.equal(p.totalCentimes,950);p.retirer('a');assert.equal(p.totalCentimes,200);
  assert.throws(()=>p.ajouter('c',200,0),RangeError);
  assert.throws(()=>p.ajouter('b',150,1),Error);
});

test('TP 21-01 — Comparer copie et reference', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "21 - Immutabilite et fonctions pures/Code/CH21-TP01-solution.js"));
  const avant={id:1,nom:'A',prix:2};const apres=s.renommerProduit(avant,'B');
  assert.deepEqual(apres,{id:1,nom:'B',prix:2});assert.deepEqual(avant,{id:1,nom:'A',prix:2});
  assert.notEqual(apres,avant);
});

test('TP 21-02 — Copier correctement un objet imbrique', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "21 - Immutabilite et fonctions pures/Code/CH21-TP02-solution.js"));
  const a={nom:'A',adresse:{ville:'Lyon',cp:'69000'}};
  const b=s.changerVille(a,'Paris');assert.equal(a.adresse.ville,'Lyon');
  assert.equal(b.adresse.ville,'Paris');assert.equal(b.adresse.cp,'69000');
  assert.notEqual(a.adresse,b.adresse);
});

test('TP 21-03 — Mettre a jour un tableau sans mutation', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "21 - Immutabilite et fonctions pures/Code/CH21-TP03-solution.js"));
  const a=[{id:'a',quantite:1},{id:'b',quantite:3}];
  const b=s.ajouter(a,{id:'c',quantite:1});assert.equal(b.length,3);assert.equal(a.length,2);
  const c=s.changerQuantite(a,'a',2);assert.equal(a[0].quantite,1);assert.equal(c[0].quantite,2);
  assert.equal(c[1],a[1]);assert.deepEqual(s.retirer(a,'b'),[{id:'a',quantite:1}]);
  assert.throws(()=>s.changerQuantite(a,'a',0),RangeError);
});

test('TP 21-04 — Composer un pipeline de calculs purs', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "21 - Immutabilite et fonctions pures/Code/CH21-TP04-solution.js"));
  const a=[{statut:'payee',montantCentimes:500},{statut:'brouillon',montantCentimes:200},{statut:'payee',montantCentimes:150}];
  assert.equal(s.totalPayeCentimes(a),650);assert.equal(s.totalPayeCentimes([]),0);
  assert.equal(a.length,3);assert.throws(()=>s.totalPayeCentimes([{statut:'payee',montantCentimes:-1}]),RangeError);
});

test('TP 21-05 — Trier sans modifier la source', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "21 - Immutabilite et fonctions pures/Code/CH21-TP05-solution.js"));
  const source=[{nom:'Zoé',score:7},{nom:'Ana',score:7},{nom:'Malo',score:9}];
  const avant=[...source];const sorted=s.classement(source);
  assert.deepEqual(sorted.map(x=>x.nom),['Malo','Ana','Zoé']);
  assert.deepEqual(source,avant);assert.notEqual(sorted,source);
});

test('TP 21-06 — Construire un reducteur de stock immutable', () => {
  const s = require(path.join(racine, '04 - JavaScript avance', "21 - Immutabilite et fonctions pures/Code/CH21-TP06-solution.js"));
  const initial=[{id:'a',nom:'Stylo',quantite:2}];
  const vente=s.appliquerAction(initial,{type:'vendre',id:'a',quantite:1});
  assert.equal(vente[0].quantite,1);assert.equal(initial[0].quantite,2);
  const ajout=s.appliquerAction(vente,{type:'ajouter',id:'b',nom:'Classeur',quantite:3});
  assert.deepEqual(ajout.map(x=>x.id),['a','b']);
  assert.equal(s.appliquerAction(ajout,{type:'corriger',id:'b',quantite:0})[1].quantite,0);
  assert.throws(()=>s.appliquerAction(initial,{type:'vendre',id:'a',quantite:3}),RangeError);
  assert.throws(()=>s.appliquerAction(initial,{type:'supprimer',id:'a',quantite:1}),/inconnue/);
});

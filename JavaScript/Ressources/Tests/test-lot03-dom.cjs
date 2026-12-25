// Vérifications isolées du DOM et des événements (sans bibliothèque externe).
// Ce n'est PAS un navigateur : les vérifications visuelles restent manuelles.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const base = path.join(__dirname, '..','..','02 - Navigateur et DOM');
class Element {
  constructor(tag='div', id='') {
    this.tagName=tag.toUpperCase(); this.id=id;this.textContent='';this.value='';this.dataset={};this.parent=null;
    this.children=[];this.events={};this.attrs={};this.classes=new Set();
    this.classList={add:(name)=>this.classes.add(name),remove:(name)=>this.classes.delete(name),contains:(name)=>this.classes.has(name)};
  }
  append(...parts) { for(const p of parts){p.parent=this;this.children.push(p)} }
  replaceChildren(...parts) {this.children.forEach(x=>x.parent=null);this.children=[];this.append(...parts)}
  remove(){if(this.parent){this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null}}
  contains(other){for(let x=other;x;x=x.parent)if(x===this)return true;return false}
  setAttribute(k,v){this.attrs[k]=v}
  addEventListener(type,fn){(this.events[type]??=[]).push(fn)}
  dispatch(type,target=this){let prevented=false;for(const fn of this.events[type]||[])fn({type,target,preventDefault:()=>{prevented=true}});return prevented}
  matches(selector){
    if(selector==='li')return this.tagName==='LI';
    if(selector==='button[data-id]')return this.tagName==='BUTTON'&&this.dataset.id!==undefined;
    if(selector==='button[data-action="retirer"]')return this.tagName==='BUTTON'&&this.dataset.action==='retirer';
    return false;
  }
  closest(selector){for(let n=this;n;n=n.parent)if(n.matches(selector))return n;return null}
}
function fixture(ch,tp,ids){
  const elements={};for(const [id,tag] of Object.entries(ids))elements[id]=new Element(tag,id);
  const doc={getElementById(id){return elements[id]??null},querySelector(s){return s.startsWith('#')?elements[s.slice(1)]??null:null},createElement(tag){return new Element(tag)}};
  const ctx=vm.createContext({document:doc,console});
  const prefix=`CH${String(ch).padStart(2,'0')}-TP${String(tp).padStart(2,'0')}-solution.js`;
  const dir=ch===8?'08 - Manipuler le DOM':'09 - Evenements et formulaires';
  vm.runInContext(fs.readFileSync(path.join(base,dir,'Code',prefix),'utf8'),ctx,{timeout:1500});
  return {elements,ctx};
}
let checks=0;
function equal(a,b){assert.equal(a,b);checks++}
function ok(x){assert.ok(x);checks++}
let t,e,es;
t=fixture(8,1,{titre:'h1'});equal(t.elements.titre.textContent,'Mon catalogue JavaScript');
t=fixture(8,2,{alerte:'p',statut:'p'});ok(t.elements.alerte.classes.has('important'));equal(t.elements.statut.textContent,'Alerte active');
t=fixture(8,3,{liste:'ul'});equal(t.elements.liste.children.length,3);equal(t.elements.liste.children[0].textContent,'Stylo');
t=fixture(8,4,{catalogue:'section'});equal(t.elements.catalogue.children.length,2);equal(t.elements.catalogue.children[1].children[0].textContent,'<Promo>');
t=fixture(8,5,{fiche:'article',visuel:'img',legende:'p'});equal(t.elements.fiche.dataset.id,'42');ok(t.elements.visuel.attrs.alt.includes('cahier'));
t=fixture(8,6,{catalogue:'section',resume:'p'});equal(t.elements.catalogue.children.length,3);equal(t.elements.resume.textContent,'3 produits, 1 rupture');vm.runInContext('afficherProduits([])',t.ctx);equal(t.elements.catalogue.children[0].textContent,'Aucun produit');
t=fixture(9,1,{ajouter:'button',compteur:'output'});for(let i=0;i<3;i++)t.elements.ajouter.dispatch('click');equal(t.elements.compteur.textContent,'3');
t=fixture(9,2,{nom:'input',apercu:'p'});t.elements.nom.value=' Ada ';t.elements.nom.dispatch('input');equal(t.elements.apercu.textContent,'Bonjour, Ada !');t.elements.nom.value='   ';t.elements.nom.dispatch('input');equal(t.elements.apercu.textContent,'Bonjour !');
t=fixture(9,3,{formulaire:'form',titre:'input',message:'p'});t.elements.titre.value='  ';ok(t.elements.formulaire.dispatch('submit'));equal(t.elements.message.textContent,'Titre requis');t.elements.titre.value='RDV';t.elements.formulaire.dispatch('submit');equal(t.elements.message.textContent,'Créé : RDV');
t=fixture(9,4,{liste:'ul'});e=t.elements.liste;for(let i=0;i<3;i++){let li=new Element('li');let b=new Element('button');b.dataset.action='retirer';li.append(b);e.append(li)}e.dispatch('click',e.children[1].children[0]);equal(e.children.length,2);
t=fixture(9,5,{recherche:'input',resultats:'ul'});equal(t.elements.resultats.children.length,4);t.elements.recherche.value='c';t.elements.recherche.dispatch('input');equal(t.elements.resultats.children.length,2);t.elements.recherche.value='zzz';t.elements.recherche.dispatch('input');equal(t.elements.resultats.children[0].textContent,'Aucun résultat');
t=fixture(9,6,{formulaire:'form',nom:'input',recherche:'input',liste:'ul',compteur:'p',message:'p'});es=t.elements;equal(es.liste.children.length,2);es.nom.value=' Classeur ';ok(es.formulaire.dispatch('submit'));equal(es.liste.children.length,3);equal(es.compteur.textContent,'3 articles');es.recherche.value='clas';es.recherche.dispatch('input');equal(es.liste.children.length,1);equal(es.liste.children[0].children[0].textContent,'Classeur ');es.liste.dispatch('click',es.liste.children[0].children[1]);equal(es.compteur.textContent,'2 articles');es.nom.value=' ';es.formulaire.dispatch('submit');equal(es.message.textContent,'Nom obligatoire');
console.log(`OK — simulation DOM isolée : ${checks} vérifications (affichage navigateur à contrôler séparément).`);

import test from "node:test";
import assert from "node:assert/strict";
import {pathToFileURL} from "node:url";
import {resolve} from "node:path";

const root=new URL("../../",import.meta.url);

test("CH22-TP01: Compter les statuts avec Map",async()=>{
  const m=await import(new URL("04 - JavaScript avance/22 - Collections dates et regex/Code/CH22-TP01-solution.mjs",root));
  const result=m.countByStatus([{status:'todo'},{status:'done'},{status:'todo'}]); assert.equal(result.get('todo'),2);assert.equal(result.get('done'),1);assert.equal(m.countByStatus([]).size,0);
});

test("CH22-TP02: Extraire les étiquettes uniques",async()=>{
  const m=await import(new URL("04 - JavaScript avance/22 - Collections dates et regex/Code/CH22-TP02-solution.mjs",root));
  assert.deepEqual(m.uniqueLabels([{labels:['ux','js']},{labels:['js','test']}]),['ux','js','test']);assert.deepEqual(m.uniqueLabels([]),[]);
});

test("CH22-TP03: Trier des échéances ISO",async()=>{
  const m=await import(new URL("04 - JavaScript avance/22 - Collections dates et regex/Code/CH22-TP03-solution.mjs",root));
  const a=[{id:1,dueAt:null},{id:2,dueAt:'2026-10-20'},{id:3,dueAt:'2026-10-01'}];assert.deepEqual(m.sortByDueDate(a).map(x=>x.id),[3,2,1]);assert.equal(a[0].id,1);
});

test("CH22-TP04: Afficher une date et un montant",async()=>{
  const m=await import(new URL("04 - JavaScript avance/22 - Collections dates et regex/Code/CH22-TP04-solution.mjs",root));
  const d=m.displayInvoice(25.5,'2026-10-31','fr-FR');assert.match(d.date,/octobre/);assert.match(d.amount,/25/); assert.throws(()=>m.displayInvoice(NaN,'2026-01-01'));
});

test("CH22-TP05: Valider un identifiant par regex",async()=>{
  const m=await import(new URL("04 - JavaScript avance/22 - Collections dates et regex/Code/CH22-TP05-solution.mjs",root));
  assert.equal(m.parseTicketId('TASK-0042'),42);assert.equal(m.parseTicketId('xTASK-0042'),null);assert.equal(m.parseTicketId('TASK-42'),null);
});

test("CH22-TP06: Produire un rapport de tickets",async()=>{
  const m=await import(new URL("04 - JavaScript avance/22 - Collections dates et regex/Code/CH22-TP06-solution.mjs",root));
  const r=m.ticketReport([{status:'todo',labels:['a','b'],cost:10},{status:'todo',labels:['b'],cost:5}]);assert.equal(r.count,2);assert.equal(r.byStatus.todo,2);assert.deepEqual(r.labels,['a','b']);assert.match(r.totalFormatted,/15/);
});

test("CH23-TP01: Séparer les sélecteurs du rendu",async()=>{
  const m=await import(new URL("04 - JavaScript avance/23 - Architecture et patterns/Code/CH23-TP01-solution.mjs",root));
  const a=[{title:'Faire tests',status:'todo'},{title:'Lire',status:'done'}];assert.deepEqual(m.selectVisible(a,'todo','TESTS').map(x=>x.title),['Faire tests']);assert.equal(a.length,2);
});

test("CH23-TP02: Créer un dépôt en mémoire",async()=>{
  const m=await import(new URL("04 - JavaScript avance/23 - Architecture et patterns/Code/CH23-TP02-solution.mjs",root));
  const repo=m.createRepository([{id:'a',title:'X'}]);const a=repo.all();a[0].title='Y';assert.equal(repo.all()[0].title,'X');repo.save({id:'a',title:'Z'});assert.equal(repo.all().length,1);
});

test("CH23-TP03: Construire un bus d événements",async()=>{
  const m=await import(new URL("04 - JavaScript avance/23 - Architecture et patterns/Code/CH23-TP03-solution.mjs",root));
  const bus=m.createEventBus();let n=0;const off=bus.on('added',x=>n+=x);bus.emit('added',2);off();bus.emit('added',2);assert.equal(n,2);
});

test("CH23-TP04: Centraliser un état avec un store",async()=>{
  const m=await import(new URL("04 - JavaScript avance/23 - Architecture et patterns/Code/CH23-TP04-solution.mjs",root));
  const store=m.createStore((s,a)=>({n:s.n+a.delta}),{n:0});let called=0;const off=store.subscribe(()=>called++);store.dispatch({delta:3});off();store.dispatch({delta:1});assert.equal(store.getState().n,4);assert.equal(called,1);
});

test("CH23-TP05: Créer un adaptateur de stockage",async()=>{
  const m=await import(new URL("04 - JavaScript avance/23 - Architecture et patterns/Code/CH23-TP05-solution.mjs",root));
  const values=new Map();const storage={getItem:k=>values.has(k)?values.get(k):null,setItem:(k,v)=>values.set(k,v)};const a=m.createStorageAdapter(storage);assert.deepEqual(a.read([]),[]);a.write({x:2});assert.deepEqual(a.read(null),{x:2});values.set('board','!');assert.equal(a.read('fallback'),'fallback');
});

test("CH23-TP06: Assembler un service par injection",async()=>{
  const m=await import(new URL("04 - JavaScript avance/23 - Architecture et patterns/Code/CH23-TP06-solution.mjs",root));
  let records=[];const repo={all:()=>records.map(x=>({...x})),save:x=>{records=records.filter(y=>y.id!==x.id).concat(x)}};let n=0;const bus={emit:()=>n++};const s=m.createBoardService({repository:repo,events:bus});s.add({id:'a',title:' A ',status:'todo'});s.move('a','done');assert.equal(records[0].status,'done');assert.equal(records[0].title,'A');assert.equal(n,2);assert.throws(()=>s.move('b','done'));
});

test("CH24-TP01: Diagnostiquer un faux défaut de valeur",async()=>{
  const m=await import(new URL("04 - JavaScript avance/24 - Debug tests et qualite/Code/CH24-TP01-solution.mjs",root));
  assert.equal(m.normalizeCount(0),0);assert.equal(m.normalizeCount(undefined),10);assert.throws(()=>m.normalizeCount(-1));assert.throws(()=>m.normalizeCount(2.5));
});

test("CH24-TP02: Valider des données aux frontières",async()=>{
  const m=await import(new URL("04 - JavaScript avance/24 - Debug tests et qualite/Code/CH24-TP02-solution.mjs",root));
  assert.equal(m.parsePage('3'),3);assert.equal(m.parsePage(''),1);assert.throws(()=>m.parsePage('0'));assert.throws(()=>m.parsePage('3.5'));assert.throws(()=>m.parsePage(' 3 '));
});

test("CH24-TP03: Écrire une fonction unitaire testable",async()=>{
  const m=await import(new URL("04 - JavaScript avance/24 - Debug tests et qualite/Code/CH24-TP03-solution.mjs",root));
  assert.equal(m.calculateProgress([]),0);assert.equal(m.calculateProgress([{status:'done'},{status:'todo'}]),50);assert.equal(m.calculateProgress([{status:'done'}]),100);
});

test("CH24-TP04: Tester les transitions autorisées",async()=>{
  const m=await import(new URL("04 - JavaScript avance/24 - Debug tests et qualite/Code/CH24-TP04-solution.mjs",root));
  const old=[{id:'1',status:'todo'},{id:'2',status:'done'}];const next=m.moveTask(old,'1','doing');assert.equal(old[0].status,'todo');assert.equal(next[0].status,'doing');assert.throws(()=>m.moveTask(old,'3','done'));assert.throws(()=>m.moveTask(old,'1','invalid'));
});

test("CH24-TP05: Injecter une horloge de test",async()=>{
  const m=await import(new URL("04 - JavaScript avance/24 - Debug tests et qualite/Code/CH24-TP05-solution.mjs",root));
  const now=new Date('2026-10-31T15:00:00Z');assert.equal(m.isOverdue({dueAt:'2026-10-30',status:'todo'},now),true);assert.equal(m.isOverdue({dueAt:'2026-10-31',status:'todo'},now),false);assert.equal(m.isOverdue({dueAt:'2026-10-30',status:'done'},now),false);
});

test("CH24-TP06: Fiabiliser un traitement de commandes",async()=>{
  const m=await import(new URL("04 - JavaScript avance/24 - Debug tests et qualite/Code/CH24-TP06-solution.mjs",root));
  const a=m.applyCommand([],{type:'add',task:{id:'a',title:' Test ',status:'todo'}});const b=m.applyCommand(a,{type:'move',id:'a',status:'done'});assert.equal(a[0].status,'todo');assert.equal(b[0].status,'done');assert.deepEqual(m.applyCommand(b,{type:'remove',id:'a'}),[]);assert.throws(()=>m.applyCommand(a,{type:'add',task:{id:'a',title:'B',status:'todo'}}));assert.throws(()=>m.applyCommand(a,{type:'xx'}));
});

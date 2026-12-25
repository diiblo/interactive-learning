import test from 'node:test';
import assert from 'node:assert/strict';
import {createTask,addTask,moveTask,removeTask,selectTasks,countByStatus,validateSnapshot} from '../src/board.mjs';
import {createBrowserStorage} from '../src/storage.mjs';

test('crée une tâche valide',()=>assert.deepEqual(createTask('1','  Tester  '),{id:'1',title:'Tester',status:'todo'}));
test('refuse un titre vide',()=>assert.throws(()=>createTask('1','    ')));
test('refuse un titre trop long',()=>assert.throws(()=>createTask('1','x'.repeat(101))));
test('refuse un statut absent',()=>assert.throws(()=>createTask('1','OK','later')));
test('ajoute sans muter',()=>{const input=[];const out=addTask(input,createTask('1','A'));assert.equal(input.length,0);assert.equal(out.length,1);});
test('interdit un identifiant dupliqué',()=>{const a=addTask([],createTask('1','A'));assert.throws(()=>addTask(a,createTask('1','B')));});
test('déplace sans muter',()=>{const a=[createTask('1','A')];const b=moveTask(a,'1','done');assert.equal(a[0].status,'todo');assert.equal(b[0].status,'done');});
test('refuse un déplacement vers un statut inconnu',()=>assert.throws(()=>moveTask([createTask('1','A')],'1','later')));
test('refuse un id manquant',()=>assert.throws(()=>moveTask([],'x','done')));
test('supprime une tâche sans mutation',()=>{const a=[createTask('1','A')];assert.equal(removeTask(a,'1').length,0);assert.equal(a.length,1);});
test('cherche sans distinction de casse',()=>{const a=[createTask('1','Tester')];assert.equal(selectTasks(a,'todo','TEST').length,1);});
test('compte les statuts indépendamment du filtre',()=>{const a=[createTask('1','A'),createTask('2','B','done')];assert.deepEqual(countByStatus(a),{todo:1,doing:0,done:1});});
test('ignore les données de stockage endommagées',()=>{const data=validateSnapshot([{id:'1',title:'OK',status:'todo'},{id:'1',title:'copie',status:'todo'},null]);assert.equal(data.length,1);});
test('adapte un stockage fictif et lit du JSON invalide',()=>{const store=new Map();const memory={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,v)};const storage=createBrowserStorage(memory);assert.deepEqual(storage.load(),[]);assert.equal(storage.save([createTask('1','A')]),true);assert.equal(storage.load().length,1);store.set('kanbanjs-v1','!');assert.deepEqual(storage.load(),[]);});

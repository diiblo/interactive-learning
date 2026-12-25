# Corrigé TP 24-06 — Fiabiliser un traitement de commandes

## Démarche

Sépare validation, mise à jour et refus ; couvre les chemins d’erreur avec des tests. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function applyCommand(tasks,command) {
  const allowed=new Set(['todo','doing','done']);
  if(command.type==='add') {
    const t=command.task;
    if(!t?.id||typeof t.title!=='string'||!t.title.trim()||!allowed.has(t.status)) throw new Error('Tâche invalide');
    if(tasks.some(x=>x.id===t.id)) throw new Error('ID dupliqué');
    return [...tasks,{...t,title:t.title.trim()}];
  }
  if(command.type==='move') {
    if(!allowed.has(command.status)||!tasks.some(x=>x.id===command.id)) throw new Error('Transition invalide');
    return tasks.map(x=>x.id===command.id?{...x,status:command.status}:x);
  }
  if(command.type==='remove') {
    if(!tasks.some(x=>x.id===command.id)) throw new Error('Tâche absente');
    return tasks.filter(x=>x.id!==command.id);
  }
  throw new Error('Commande inconnue');
}
```

**Code exécutable :** `Code/CH24-TP06-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const a=m.applyCommand([],{type:'add',task:{id:'a',title:' Test ',status:'todo'}});const b=m.applyCommand(a,{type:'move',id:'a',status:'done'});assert.equal(a[0].status,'todo');assert.equal(b[0].status,'done');assert.deepEqual(m.applyCommand(b,{type:'remove',id:'a'}),[]);assert.throws(()=>m.applyCommand(a,{type:'add',task:{id:'a',title:'B',status:'todo'}}));assert.throws(()=>m.applyCommand(a,{type:'xx'}));
```

## Ce qu'il faut retenir

Un test doit contrôler aussi le cas limite ou l’échec, pas uniquement le chemin nominal.

[[04 - JavaScript avance/24 - Debug tests et qualite/TP/TP 06 - Fiabiliser un traitement de commandes|Retour à l’énoncé]]

# Corrigé TP 23-06 — Assembler un service par injection

## Démarche

Le service dépend d’interfaces injectées, pas directement du DOM ou de localStorage. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function createBoardService({repository,events}) {
  const allowed=new Set(['todo','doing','done']);
  return {
    add(task){
      if(!task?.id || typeof task.title!=='string' || !task.title.trim()) throw new Error('Tâche invalide');
      if(!allowed.has(task.status)) throw new Error('Statut invalide');
      if(repository.all().some(x=>x.id===task.id)) throw new Error('Identifiant déjà utilisé');
      repository.save({...task,title:task.title.trim()}); events.emit('changed',repository.all());
    },
    move(id,status){
      if(!allowed.has(status)) throw new Error('Statut invalide');
      const task=repository.all().find(x=>x.id===id);
      if(!task) throw new Error('Tâche introuvable');
      repository.save({...task,status});events.emit('changed',repository.all());
    }
  };
}
```

**Code exécutable :** `Code/CH23-TP06-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
let records=[];const repo={all:()=>records.map(x=>({...x})),save:x=>{records=records.filter(y=>y.id!==x.id).concat(x)}};let n=0;const bus={emit:()=>n++};const s=m.createBoardService({repository:repo,events:bus});s.add({id:'a',title:' A ',status:'todo'});s.move('a','done');assert.equal(records[0].status,'done');assert.equal(records[0].title,'A');assert.equal(n,2);assert.throws(()=>s.move('b','done'));
```

## Ce qu'il faut retenir

Une frontière claire rend le code remplaçable et testable.

[[04 - JavaScript avance/23 - Architecture et patterns/TP/TP 06 - Assembler un service par injection|Retour à l’énoncé]]

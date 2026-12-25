# Corrigé TP 24-04 — Tester les transitions autorisées

## Démarche

Teste le cas normal et les cas interdits ; protège l’invariant des états. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function moveTask(tasks,id,target) {
  if(!['todo','doing','done'].includes(target)) throw new Error('Statut invalide');
  if(!tasks.some(task=>task.id===id)) throw new Error('Tâche introuvable');
  return tasks.map(task=>task.id===id?{...task,status:target}:task);
}
```

**Code exécutable :** `Code/CH24-TP04-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const old=[{id:'1',status:'todo'},{id:'2',status:'done'}];const next=m.moveTask(old,'1','doing');assert.equal(old[0].status,'todo');assert.equal(next[0].status,'doing');assert.throws(()=>m.moveTask(old,'3','done'));assert.throws(()=>m.moveTask(old,'1','invalid'));
```

## Ce qu'il faut retenir

Un test doit contrôler aussi le cas limite ou l’échec, pas uniquement le chemin nominal.

[[04 - JavaScript avance/24 - Debug tests et qualite/TP/TP 04 - Tester les transitions autorisées|Retour à l’énoncé]]

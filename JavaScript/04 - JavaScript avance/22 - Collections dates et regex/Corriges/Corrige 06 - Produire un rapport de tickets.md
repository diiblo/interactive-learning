# Corrigé TP 22-06 — Produire un rapport de tickets

## Démarche

Compose les collections spécialisées en finissant par des valeurs simples pour l’UI. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function ticketReport(tasks, locale='fr-FR') {
  const statuses=new Map();
  const labels=new Set();
  let total=0;
  for (const task of tasks) {
    statuses.set(task.status,(statuses.get(task.status) ?? 0)+1);
    for (const label of task.labels) labels.add(label);
    total+=task.cost;
  }
  return {
    count:tasks.length,
    byStatus:Object.fromEntries(statuses),
    labels:[...labels],
    totalFormatted:new Intl.NumberFormat(locale,{style:'currency',currency:'EUR'}).format(total)
  };
}
```

**Code exécutable :** `Code/CH22-TP06-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const r=m.ticketReport([{status:'todo',labels:['a','b'],cost:10},{status:'todo',labels:['b'],cost:5}]);assert.equal(r.count,2);assert.equal(r.byStatus.todo,2);assert.deepEqual(r.labels,['a','b']);assert.match(r.totalFormatted,/15/);
```

## Ce qu'il faut retenir

La forme et les contraintes d’une entrée doivent être explicites.

[[04 - JavaScript avance/22 - Collections dates et regex/TP/TP 06 - Produire un rapport de tickets|Retour à l’énoncé]]

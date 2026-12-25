# Corrigé TP 22-01 — Compter les statuts avec Map

## Démarche

Utiliser `new Map()`, `get(...) ?? 0`, puis `set`. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function countByStatus(tasks) {
  const counts = new Map();
  for (const task of tasks) {
    counts.set(task.status, (counts.get(task.status) ?? 0) + 1);
  }
  return counts;
}
```

**Code exécutable :** `Code/CH22-TP01-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const result=m.countByStatus([{status:'todo'},{status:'done'},{status:'todo'}]); assert.equal(result.get('todo'),2);assert.equal(result.get('done'),1);assert.equal(m.countByStatus([]).size,0);
```

## Ce qu'il faut retenir

La forme et les contraintes d’une entrée doivent être explicites.

[[04 - JavaScript avance/22 - Collections dates et regex/TP/TP 01 - Compter les statuts avec Map|Retour à l’énoncé]]

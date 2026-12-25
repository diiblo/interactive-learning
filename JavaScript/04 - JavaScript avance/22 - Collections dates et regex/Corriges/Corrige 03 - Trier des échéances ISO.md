# Corrigé TP 22-03 — Trier des échéances ISO

## Démarche

Utilise `toSorted` si disponible ou `[...tasks].sort`; l’ordre ISO est chronologique pour ce format. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function sortByDueDate(tasks) {
  return [...tasks].sort((a,b) => {
    if (!a.dueAt) return b.dueAt ? 1 : 0;
    if (!b.dueAt) return -1;
    return a.dueAt.localeCompare(b.dueAt);
  });
}
```

**Code exécutable :** `Code/CH22-TP03-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const a=[{id:1,dueAt:null},{id:2,dueAt:'2026-10-20'},{id:3,dueAt:'2026-10-01'}];assert.deepEqual(m.sortByDueDate(a).map(x=>x.id),[3,2,1]);assert.equal(a[0].id,1);
```

## Ce qu'il faut retenir

La forme et les contraintes d’une entrée doivent être explicites.

[[04 - JavaScript avance/22 - Collections dates et regex/TP/TP 03 - Trier des échéances ISO|Retour à l’énoncé]]

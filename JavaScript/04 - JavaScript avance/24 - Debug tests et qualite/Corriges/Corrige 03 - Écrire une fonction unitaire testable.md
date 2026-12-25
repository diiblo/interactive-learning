# Corrigé TP 24-03 — Écrire une fonction unitaire testable

## Démarche

Calcule avec `filter` et `Math.round` ; teste zéro, total et répartition partielle. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function calculateProgress(tasks) {
  if(tasks.length===0) return 0;
  return Math.round(tasks.filter(x=>x.status==='done').length/tasks.length*100);
}
```

**Code exécutable :** `Code/CH24-TP03-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
assert.equal(m.calculateProgress([]),0);assert.equal(m.calculateProgress([{status:'done'},{status:'todo'}]),50);assert.equal(m.calculateProgress([{status:'done'}]),100);
```

## Ce qu'il faut retenir

Un test doit contrôler aussi le cas limite ou l’échec, pas uniquement le chemin nominal.

[[04 - JavaScript avance/24 - Debug tests et qualite/TP/TP 03 - Écrire une fonction unitaire testable|Retour à l’énoncé]]

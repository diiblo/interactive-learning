# Corrigé TP 22-02 — Extraire les étiquettes uniques

## Démarche

Parcours les tableaux puis ajoute à un `Set`; transforme avec `[...set]`. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function uniqueLabels(tasks) {
  const labels = new Set();
  for (const task of tasks) {
    for (const label of task.labels) labels.add(label);
  }
  return [...labels];
}
```

**Code exécutable :** `Code/CH22-TP02-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
assert.deepEqual(m.uniqueLabels([{labels:['ux','js']},{labels:['js','test']}]),['ux','js','test']);assert.deepEqual(m.uniqueLabels([]),[]);
```

## Ce qu'il faut retenir

La forme et les contraintes d’une entrée doivent être explicites.

[[04 - JavaScript avance/22 - Collections dates et regex/TP/TP 02 - Extraire les étiquettes uniques|Retour à l’énoncé]]

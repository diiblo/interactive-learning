# Corrigé 25-06 — Prévoir l’ordre des tâches asynchrones

## Raisonnement

Node possède un event loop. Dans cet exercice, `queueMicrotask` s’exécute avant le callback du timer planifié.

Le fonctionnement de `process.nextTick` est spécifique à Node ; évite de le confondre avec les Promises du navigateur.

## Solution JavaScript complète

```js
export async function executionOrder() {
  const events = ['synchrone'];
  await new Promise(resolve => {
    queueMicrotask(() => events.push('microtâche'));
    setTimeout(() => { events.push('timer'); resolve(); }, 0);
  });
  return events;
}
```

**Fichier exécutable :** `Code/CH25-TP06-solution.mjs`.

## Vérification

Depuis la racine du coffre Obsidian :

```bash
node --test Ressources/Tests/lot09.test.mjs
```

Le test contient un scénario couvrant ce TP et les cas limites indiqués dans la consigne. Il vérifie les **solutions fournies**, pas ton fichier de départ.

## À retenir

- Node possède un event loop. Dans cet exercice, `queueMicrotask` s’exécute avant le callback du timer planifié.
- Le fonctionnement de `process.nextTick` est spécifique à Node ; évite de le confondre avec les Promises du navigateur.

[[05 - Node et production/25 - Runtime Node et modules/TP/TP 06 - Prévoir l’ordre des tâches asynchrones|Retour à l’énoncé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Parcours du chapitre]]

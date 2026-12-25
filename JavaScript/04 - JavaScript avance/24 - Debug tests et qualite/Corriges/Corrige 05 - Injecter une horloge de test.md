# Corrigé TP 24-05 — Injecter une horloge de test

## Démarche

L’injection de la date courante rend les tests déterministes. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function isOverdue(task,now) {
  if(!task.dueAt||task.status==='done') return false;
  const today=new Date(now).toISOString().slice(0,10);
  return task.dueAt<today;
}
```

**Code exécutable :** `Code/CH24-TP05-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const now=new Date('2026-10-31T15:00:00Z');assert.equal(m.isOverdue({dueAt:'2026-10-30',status:'todo'},now),true);assert.equal(m.isOverdue({dueAt:'2026-10-31',status:'todo'},now),false);assert.equal(m.isOverdue({dueAt:'2026-10-30',status:'done'},now),false);
```

## Ce qu'il faut retenir

Un test doit contrôler aussi le cas limite ou l’échec, pas uniquement le chemin nominal.

[[04 - JavaScript avance/24 - Debug tests et qualite/TP/TP 05 - Injecter une horloge de test|Retour à l’énoncé]]

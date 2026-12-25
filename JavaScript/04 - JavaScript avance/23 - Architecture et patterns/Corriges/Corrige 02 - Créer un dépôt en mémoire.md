# Corrigé TP 23-02 — Créer un dépôt en mémoire

## Démarche

Une closure garde le `Map` privé ; `structuredClone` isole les valeurs. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function createRepository(seed=[]) {
  const records=new Map(seed.map(task=>[task.id,structuredClone(task)]));
  return {
    all:()=>[...records.values()].map(task=>structuredClone(task)),
    save(task){ if(!task?.id) throw new Error('id requis'); records.set(task.id,structuredClone(task)); }
  };
}
```

**Code exécutable :** `Code/CH23-TP02-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const repo=m.createRepository([{id:'a',title:'X'}]);const a=repo.all();a[0].title='Y';assert.equal(repo.all()[0].title,'X');repo.save({id:'a',title:'Z'});assert.equal(repo.all().length,1);
```

## Ce qu'il faut retenir

Une frontière claire rend le code remplaçable et testable.

[[04 - JavaScript avance/23 - Architecture et patterns/TP/TP 02 - Créer un dépôt en mémoire|Retour à l’énoncé]]

# Corrigé TP 23-01 — Séparer les sélecteurs du rendu

## Démarche

Garde cette fonction pure dans un module indépendant du navigateur. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function selectVisible(tasks,status='all',query='') {
  const q=query.trim().toLocaleLowerCase();
  return tasks.filter(task => (status==='all'||task.status===status) && task.title.toLocaleLowerCase().includes(q));
}
```

**Code exécutable :** `Code/CH23-TP01-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const a=[{title:'Faire tests',status:'todo'},{title:'Lire',status:'done'}];assert.deepEqual(m.selectVisible(a,'todo','TESTS').map(x=>x.title),['Faire tests']);assert.equal(a.length,2);
```

## Ce qu'il faut retenir

Une frontière claire rend le code remplaçable et testable.

[[04 - JavaScript avance/23 - Architecture et patterns/TP/TP 01 - Séparer les sélecteurs du rendu|Retour à l’énoncé]]

# Corrigé TP 24-02 — Valider des données aux frontières

## Démarche

Ne traite pas automatiquement `Number("")` comme une page légitime. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function parsePage(raw) {
  if(raw===null||raw===undefined||raw==='') return 1;
  if(typeof raw!=='number' && (typeof raw!=='string'||!/^[1-9]\d*$/.test(raw))) throw new RangeError('Page invalide');
  const page=Number(raw);
  if(!Number.isSafeInteger(page)||page<1) throw new RangeError('Page invalide');
  return page;
}
```

**Code exécutable :** `Code/CH24-TP02-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
assert.equal(m.parsePage('3'),3);assert.equal(m.parsePage(''),1);assert.throws(()=>m.parsePage('0'));assert.throws(()=>m.parsePage('3.5'));assert.throws(()=>m.parsePage(' 3 '));
```

## Ce qu'il faut retenir

Un test doit contrôler aussi le cas limite ou l’échec, pas uniquement le chemin nominal.

[[04 - JavaScript avance/24 - Debug tests et qualite/TP/TP 02 - Valider des données aux frontières|Retour à l’énoncé]]

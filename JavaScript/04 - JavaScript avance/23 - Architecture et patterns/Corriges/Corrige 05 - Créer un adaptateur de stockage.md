# Corrigé TP 23-05 — Créer un adaptateur de stockage

## Démarche

L’API navigateur `localStorage` peut échouer : isole-la derrière une interface testable. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function createStorageAdapter(storage,key='board') {
  return {
    read(fallback){try {const raw=storage.getItem(key);return raw===null?fallback:JSON.parse(raw);}catch{return fallback;}},
    write(value){storage.setItem(key,JSON.stringify(value));}
  };
}
```

**Code exécutable :** `Code/CH23-TP05-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const values=new Map();const storage={getItem:k=>values.has(k)?values.get(k):null,setItem:(k,v)=>values.set(k,v)};const a=m.createStorageAdapter(storage);assert.deepEqual(a.read([]),[]);a.write({x:2});assert.deepEqual(a.read(null),{x:2});values.set('board','!');assert.equal(a.read('fallback'),'fallback');
```

## Ce qu'il faut retenir

Une frontière claire rend le code remplaçable et testable.

[[04 - JavaScript avance/23 - Architecture et patterns/TP/TP 05 - Créer un adaptateur de stockage|Retour à l’énoncé]]

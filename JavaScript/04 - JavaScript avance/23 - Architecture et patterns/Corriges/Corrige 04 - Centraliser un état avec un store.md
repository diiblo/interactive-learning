# Corrigé TP 23-04 — Centraliser un état avec un store

## Démarche

Ne donne pas aux composants un accès direct à la variable `state` ; fais passer toute modification par `dispatch`. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function createStore(reducer,initialState) {
  let state=initialState;
  const subscribers=new Set();
  return {
    getState:()=>state,
    dispatch(action){state=reducer(state,action);for(const callback of [...subscribers])callback(state);return state;},
    subscribe(callback){subscribers.add(callback);return ()=>subscribers.delete(callback);}
  };
}
```

**Code exécutable :** `Code/CH23-TP04-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const store=m.createStore((s,a)=>({n:s.n+a.delta}),{n:0});let called=0;const off=store.subscribe(()=>called++);store.dispatch({delta:3});off();store.dispatch({delta:1});assert.equal(store.getState().n,4);assert.equal(called,1);
```

## Ce qu'il faut retenir

Une frontière claire rend le code remplaçable et testable.

[[04 - JavaScript avance/23 - Architecture et patterns/TP/TP 04 - Centraliser un état avec un store|Retour à l’énoncé]]

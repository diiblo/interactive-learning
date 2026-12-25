# Corrigé TP 23-03 — Construire un bus d événements

## Démarche

Utilise une `Map` de `Set` de fonctions ; prends une copie des abonnés avant `emit`. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function createEventBus() {
  const handlers=new Map();
  return {
    on(event,callback){
      if(!handlers.has(event)) handlers.set(event,new Set());
      handlers.get(event).add(callback);
      return ()=>handlers.get(event)?.delete(callback);
    },
    emit(event,payload){ for(const callback of [...(handlers.get(event)??[])]) callback(payload); }
  };
}
```

**Code exécutable :** `Code/CH23-TP03-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
const bus=m.createEventBus();let n=0;const off=bus.on('added',x=>n+=x);bus.emit('added',2);off();bus.emit('added',2);assert.equal(n,2);
```

## Ce qu'il faut retenir

Une frontière claire rend le code remplaçable et testable.

[[04 - JavaScript avance/23 - Architecture et patterns/TP/TP 03 - Construire un bus d événements|Retour à l’énoncé]]

# Corrigé 29-06 — Limiter une série de requêtes

## Résultat attendu

Les `limit` premières sont admises ; suivantes refusées ; le compteur est remis à zéro après la fenêtre.

## Solution complète

```javascript
export function createRateLimiter({limit=3,windowMs=60000,now=()=>Date.now()}={}) {
  if(!Number.isInteger(limit)||limit<1||!Number.isInteger(windowMs)||windowMs<1) throw new Error('Configuration invalide');
  const buckets=new Map();
  return {allow(key){
    if(typeof key!=='string'||!key) return false;
    const time=now();let b=buckets.get(key);
    if(!b||time-b.start>=windowMs){b={start:time,count:0};buckets.set(key,b);}
    if(b.count>=limit)return false;b.count++;return true;
  }};
}
```

## Explication

Le limiteur en mémoire sert à l’apprentissage ; en production multi-instance, prévoir un stockage partagé.

**Pourquoi cette solution :** Conserver pour chaque clé `start` et `count` ; utiliser une horloge injectable.

## Cas de vérification

```javascript
let time=0;const l=m.createRateLimiter({limit:2,windowMs:100,now:()=>time});assert.equal(l.allow('a'),true);assert.equal(l.allow('a'),true);assert.equal(l.allow('a'),false);assert.equal(l.allow('b'),true);time=100;assert.equal(l.allow('a'),true);
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/29 - Tests et securite/TP/TP 06 - Limiter une série de requêtes|Retour au TP]] · [[05 - Node et production/29 - Tests et securite/00 - Parcours|Parcours du chapitre]]

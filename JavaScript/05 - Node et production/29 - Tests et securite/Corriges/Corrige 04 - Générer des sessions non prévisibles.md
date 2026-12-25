# Corrigé 29-04 — Générer des sessions non prévisibles

## Résultat attendu

Chaque jeton est différent et long ; expiré il devient invalide ; après revoke il est invalide.

## Solution complète

```javascript
import { randomBytes } from 'node:crypto';
export function createSessionStore({now=()=>Date.now(),ttlMs=3600000}={}) {
  if(!Number.isSafeInteger(ttlMs)||ttlMs<=0) throw new Error('Durée invalide');
  const sessions=new Map();
  return {
    create(userId){
      if(!Number.isSafeInteger(userId)||userId<=0) throw new Error('Utilisateur invalide');
      const token=randomBytes(32).toString('hex');sessions.set(token,{userId,expires:now()+ttlMs});return token;
    },
    get(token){const item=sessions.get(token);if(!item)return null;if(now()>=item.expires){sessions.delete(token);return null;}return item.userId;},
    revoke(token){sessions.delete(token);}
  };
}
```

## Explication

Un identifiant de session n’est jamais un simple compteur ou un `Math.random`. Le cookie HttpOnly sera introduit dans ProjectHub.

**Pourquoi cette solution :** `randomBytes(32).toString("hex")`, `Map` et horloge injectable pour tester l’expiration.

## Cas de vérification

```javascript
let time=100;const s=m.createSessionStore({now:()=>time,ttlMs:1000});const a=s.create(1),b=s.create(2);assert.notEqual(a,b);assert.ok(a.length>=64);assert.equal(s.get(a),1);s.revoke(b);assert.equal(s.get(b),null);time=1100;assert.equal(s.get(a),null);
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/29 - Tests et securite/TP/TP 04 - Générer des sessions non prévisibles|Retour au TP]] · [[05 - Node et production/29 - Tests et securite/00 - Parcours|Parcours du chapitre]]

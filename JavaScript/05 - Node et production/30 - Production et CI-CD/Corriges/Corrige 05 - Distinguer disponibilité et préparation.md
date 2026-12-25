# Corrigé 30-05 — Distinguer disponibilité et préparation

## Résultat attendu

200 si la base répond et si le serveur accepte encore les requêtes ; 503 sinon.

## Solution complète

```javascript
export function healthStatus({databaseReady=false,shuttingDown=false}={}) {
  const ready=databaseReady===true && shuttingDown===false;
  return {status:ready?200:503,body:{ready}};
}
```

## Explication

`/health` indique que le processus répond ; `/ready` indique qu’il peut réellement servir du trafic.

**Pourquoi cette solution :** Un objet de résultat avec `status` et `body` est facile à tester.

## Cas de vérification

```javascript
assert.deepEqual(m.healthStatus({databaseReady:true}),{status:200,body:{ready:true}});assert.equal(m.healthStatus({databaseReady:false}).status,503);assert.equal(m.healthStatus({databaseReady:true,shuttingDown:true}).status,503);
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/30 - Production et CI-CD/TP/TP 05 - Distinguer disponibilité et préparation|Retour au TP]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Parcours du chapitre]]

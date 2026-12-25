# Corrigé 30-04 — Fermer proprement un service

## Résultat attendu

`server.close` et `closeDatabase` exécutés dans le bon ordre ; en cas d’erreur de fermeture, l’erreur remonte.

## Solution complète

```javascript
export async function shutdown(server,closeDatabase) {
  try {
    await new Promise((resolve,reject)=>server.close(err=>err?reject(err):resolve()));
  } finally {
    await closeDatabase();
  }
}
```

## Explication

Un processus en déploiement doit gérer SIGTERM et éviter de perdre les écritures en cours.

**Pourquoi cette solution :** Utilise une Promise autour de `server.close(callback)` et un `finally` pour la base.

## Cas de vérification

```javascript
const calls=[];const server={close(cb){calls.push('server');cb();}};await m.shutdown(server,async()=>calls.push('db'));assert.deepEqual(calls,['server','db']);
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/30 - Production et CI-CD/TP/TP 04 - Fermer proprement un service|Retour au TP]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Parcours du chapitre]]

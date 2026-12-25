# Corrigé 30-03 — Valider la configuration de production

## Résultat attendu

PORT entier 1–65535 ; HOST fixé à 127.0.0.1 par défaut ; DB_FILE non vide ; mode production ou development.

## Solution complète

```javascript
export function loadConfig(env={}) {
  const raw=env.PORT ?? '3000';
  if(!/^\d+$/.test(String(raw)))throw new Error('PORT incorrect');
  const port=Number(raw);
  if(!Number.isInteger(port)||port<1||port>65535)throw new Error('PORT hors plage');
  const host=env.HOST ?? '127.0.0.1';
  const dbFile=env.DB_FILE ?? './data/app.sqlite';
  const mode=env.NODE_ENV ?? 'development';
  if(typeof host!=='string'||!host.trim()||typeof dbFile!=='string'||!dbFile.trim()||!['development','production','test'].includes(mode))throw new Error('Configuration incorrecte');
  return {port,host,dbFile,mode};
}
```

## Explication

La configuration doit venir de l’environnement, jamais de mots de passe ou secrets en dur.

**Pourquoi cette solution :** N’utilise pas `Number(x)||3000` qui transforme accidentellement `0` en valeur valide.

## Cas de vérification

```javascript
assert.equal(m.loadConfig({}).port,3000);assert.equal(m.loadConfig({PORT:'8080'}).port,8080);assert.throws(()=>m.loadConfig({PORT:'0'}));assert.throws(()=>m.loadConfig({PORT:'abc'}));assert.throws(()=>m.loadConfig({NODE_ENV:'secret'}));
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/30 - Production et CI-CD/TP/TP 03 - Valider la configuration de production|Retour au TP]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Parcours du chapitre]]

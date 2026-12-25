# Corrigé 29-03 — Limiter un corps JSON reçu en HTTP

## Résultat attendu

JSON valide retourné ; JSON invalide signalé par code 400 ; corps au-delà de maxBytes par code 413.

## Solution complète

```javascript
export async function readJson(req,maxBytes=4096) {
  const chunks=[]; let size=0;
  for await (const chunk of req) {
    const part=Buffer.isBuffer(chunk)?chunk:Buffer.from(chunk);
    size+=part.length;
    if(size>maxBytes){ const err=new Error('Corps trop volumineux');err.status=413;throw err; }
    chunks.push(part);
  }
  try {return JSON.parse(Buffer.concat(chunks).toString('utf8'));}
  catch{const err=new Error('JSON mal formé');err.status=400;throw err;}
}
```

## Explication

Les requêtes sont des flux : sans limite, un client peut saturer la mémoire du serveur.

**Pourquoi cette solution :** `for await...of req` ; compter les octets avec Buffer ; annoter l’erreur `status`.

## Cas de vérification

```javascript
const {Readable}=await import('node:stream');assert.deepEqual(await m.readJson(Readable.from(['{"ok":true}'])),{ok:true});await assert.rejects(()=>m.readJson(Readable.from(['{'])),e=>e.status===400);await assert.rejects(()=>m.readJson(Readable.from(['123456']),3),e=>e.status===413);
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/29 - Tests et securite/TP/TP 03 - Limiter un corps JSON reçu en HTTP|Retour au TP]] · [[05 - Node et production/29 - Tests et securite/00 - Parcours|Parcours du chapitre]]

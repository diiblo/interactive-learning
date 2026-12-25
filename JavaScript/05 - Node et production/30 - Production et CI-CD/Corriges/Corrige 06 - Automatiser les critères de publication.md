# Corrigé 30-06 — Automatiser les critères de publication

## Résultat attendu

`ready` vrai uniquement si les quatre contrôles sont vrais ; `missing` indique exactement les vérifications manquantes.

## Solution complète

```javascript
const REQUIRED=['tests','security','backup','configuration'];
export function evaluateRelease(checks={}) {
  const missing=REQUIRED.filter(key=>checks[key]!==true);
  return {ready:missing.length===0,missing};
}
```

## Explication

Un pipeline vert est une condition nécessaire, pas une garantie de sécurité totale.

**Pourquoi cette solution :** Utilise une liste constante de clés et des booléens stricts.

## Cas de vérification

```javascript
assert.deepEqual(m.evaluateRelease({tests:true,security:true,backup:true,configuration:true}),{ready:true,missing:[]});assert.deepEqual(m.evaluateRelease({tests:true}),{ready:false,missing:['security','backup','configuration']});
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/30 - Production et CI-CD/TP/TP 06 - Automatiser les critères de publication|Retour au TP]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Parcours du chapitre]]

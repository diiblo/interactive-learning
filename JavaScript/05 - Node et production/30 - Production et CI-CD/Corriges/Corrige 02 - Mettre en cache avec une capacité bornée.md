# Corrigé 30-02 — Mettre en cache avec une capacité bornée

## Résultat attendu

Après trois ajouts pour une capacité de deux, la plus ancienne disparaît ; un accès `get` rafraîchit sa priorité.

## Solution complète

```javascript
export function createLruCache(max=2) {
  if(!Number.isInteger(max)||max<1) throw new RangeError('Capacité invalide');
  const data=new Map();
  return {
    get(key){if(!data.has(key))return undefined;const v=data.get(key);data.delete(key);data.set(key,v);return v;},
    set(key,value){if(data.has(key))data.delete(key);data.set(key,value);if(data.size>max)data.delete(data.keys().next().value);},
    delete(key){return data.delete(key);},
    size(){return data.size;}
  };
}
```

## Explication

Un cache améliore les lectures répétées mais doit rester borné et être invalidé après une modification.

**Pourquoi cette solution :** `Map` conserve l’ordre d’insertion : supprimer/réinsérer quand la clé est utilisée.

## Cas de vérification

```javascript
const c=m.createLruCache(2);c.set('a',1);c.set('b',2);assert.equal(c.get('a'),1);c.set('c',3);assert.equal(c.get('b'),undefined);assert.equal(c.get('a'),1);assert.equal(c.delete('c'),true);assert.equal(c.size(),1);
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/30 - Production et CI-CD/TP/TP 02 - Mettre en cache avec une capacité bornée|Retour au TP]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Parcours du chapitre]]

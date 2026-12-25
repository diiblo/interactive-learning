# Corrigé 28-02 — Valider un livre côté serveur

## Résultat attendu

Les espaces extérieurs sont supprimés ; titre et auteur de 2 à 100 caractères ; stock entier entre 0 et 10000 ; entrées erronées rejetées.

## Solution complète

```javascript
export function validateBook(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new TypeError('Livre invalide');
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  const author = typeof input.author === 'string' ? input.author.trim() : '';
  const stock = input.stock;
  if (title.length < 2 || title.length > 100) throw new RangeError('Titre invalide');
  if (author.length < 2 || author.length > 100) throw new RangeError('Auteur invalide');
  if (!Number.isInteger(stock) || stock < 0 || stock > 10000) throw new RangeError('Stock invalide');
  return { title, author, stock };
}
```

## Explication

Valider à la frontière serveur : les formulaires du navigateur peuvent être modifiés ou contournés.

**Pourquoi cette solution :** Verifier `typeof input`, `trim`, `Number.isInteger` ; retourner un nouvel objet.

## Cas de vérification

```javascript
assert.deepEqual(m.validateBook({title:'  Dune ',author:' Herbert ',stock:3}),{title:'Dune',author:'Herbert',stock:3});assert.throws(()=>m.validateBook({title:'A',author:'Paul',stock:2}));assert.throws(()=>m.validateBook({title:'Titre',author:'Auteur',stock:-1}));assert.throws(()=>m.validateBook({title:'Titre',author:'Auteur',stock:'2'}));
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/28 - SQLite et validation/TP/TP 02 - Valider un livre côté serveur|Retour au TP]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Parcours du chapitre]]

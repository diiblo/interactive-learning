# Corrigé 29-01 — Calculer un total testable

## Résultat attendu

Calcule en centimes sans flottants ; refuse quantité négative et prix non entier ; panier vide vaut 0.

## Solution complète

```javascript
export function cartTotal(items) {
  if(!Array.isArray(items)) throw new TypeError('Panier invalide');
  return items.reduce((total,item)=>{
    if(!Number.isSafeInteger(item.priceCents) || item.priceCents<0 ||
       !Number.isSafeInteger(item.quantity) || item.quantity<0) throw new Error('Ligne invalide');
    const line=item.priceCents*item.quantity;
    if(!Number.isSafeInteger(line) || !Number.isSafeInteger(total+line)) throw new RangeError('Montant trop grand');
    return total+line;
  },0);
}
```

## Explication

Une fonction pure ne dépend pas de l’horloge, du réseau ou du DOM : elle est très facile à tester.

**Pourquoi cette solution :** Retourner la somme avec `reduce` après validation.

## Cas de vérification

```javascript
assert.equal(m.cartTotal([{priceCents:199,quantity:2},{priceCents:100,quantity:1}]),498);assert.equal(m.cartTotal([]),0);assert.throws(()=>m.cartTotal([{priceCents:1.5,quantity:1}]));assert.throws(()=>m.cartTotal([{priceCents:100,quantity:-2}]));
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/29 - Tests et securite/TP/TP 01 - Calculer un total testable|Retour au TP]] · [[05 - Node et production/29 - Tests et securite/00 - Parcours|Parcours du chapitre]]

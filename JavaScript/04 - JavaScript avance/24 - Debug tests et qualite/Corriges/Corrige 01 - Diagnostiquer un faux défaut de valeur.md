# Corrigé TP 24-01 — Diagnostiquer un faux défaut de valeur

## Démarche

`??` est plus adapté que `||` pour préserver `0`. La fonction reçoit les données en paramètres plutôt que de lire des variables globales ; ce choix permet de la tester isolément.

## Solution complète

```js
export function normalizeCount(value,fallback=10) {
  const result=value??fallback;
  if(!Number.isInteger(result)||result<0) throw new RangeError('Compteur invalide');
  return result;
}
```

**Code exécutable :** `Code/CH24-TP01-solution.mjs`.

## Vérifier

Depuis la racine du coffre, lance :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Teste la valeur nominale, une valeur limite et un cas d'erreur si la consigne le prévoit. Les assertions du test automatique correspondant sont :

```js
assert.equal(m.normalizeCount(0),0);assert.equal(m.normalizeCount(undefined),10);assert.throws(()=>m.normalizeCount(-1));assert.throws(()=>m.normalizeCount(2.5));
```

## Ce qu'il faut retenir

Un test doit contrôler aussi le cas limite ou l’échec, pas uniquement le chemin nominal.

[[04 - JavaScript avance/24 - Debug tests et qualite/TP/TP 01 - Diagnostiquer un faux défaut de valeur|Retour à l’énoncé]]

# Corrigé du TP 05 — Optional chaining et valeur par défaut

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/02 - JavaScript moderne/TP/TP 05 - Optional chaining et valeur par défaut|retour à l’énoncé]].

## Solution de référence

```js
const emailOuDefaut = (user) => user?.contact?.email ?? 'aucun email';
const score = (user) => user?.points ?? 0;

const tests = [
  { contact: { email: 'm@ex.fr' }, points: 0 },
  { contact: {}, points: 8 },
  {},
  null,
];
for (const user of tests) {
  console.log(emailOuDefaut(user), score(user));
}
```

Sortie : `m@ex.fr 0`, `aucun email 8`, `aucun email 0`, `aucun email 0`.

## Pourquoi cette solution ?

`??` ne remplace pas `0` : c’est la différence importante avec `||` dans de nombreux calculs de scores.

## Test et variante

Teste avec `points: false` et explique pourquoi `??` conserve `false`.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.

# Corrigé du TP 02 — Fonction fléchée et règles métier

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/02 - JavaScript moderne/TP/TP 02 - Fonction fléchée et règles métier|retour à l’énoncé]].

## Solution de référence

```js
const estValide = (niveau) => niveau >= 3;

const mention = (niveau) => {
  if (niveau >= 4) return 'Confirmé';
  if (niveau >= 3) return 'Intermédiaire';
  return 'À pratiquer';
};

for (const niveau of [2, 3, 4]) {
  console.log(niveau, estValide(niveau), mention(niveau));
}
```

Sortie attendue : `2 false À pratiquer`, `3 true Intermédiaire`, `4 true Confirmé`.

## Pourquoi cette solution ?

Le dernier `return` sert de cas par défaut ; les conditions sont ordonnées de la plus stricte à la moins stricte.

## Test et variante

Teste aussi les valeurs 0 et 5, sans modifier les fonctions.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.

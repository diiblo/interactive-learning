# Corrigé du TP 06 — Modules : construire un mini catalogue de compétences

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/02 - JavaScript moderne/TP/TP 06 - Modules : construire un mini catalogue de compétences|retour à l’énoncé]].

## Solution de référence

**`data.mjs`**

```js
export const competences = [
  { id: 1, nom: 'HTML', niveau: 2 },
  { id: 2, nom: 'JavaScript', niveau: 4 },
  { id: 3, nom: 'CSS', niveau: 3 },
];
```

**`calculs.mjs`**

```js
export function selectionner(liste, minimum) {
  return liste
    .filter((c) => c.niveau >= minimum)
    .toSorted((a, b) => a.nom.localeCompare(b.nom, 'fr'));
}
```

**`main.mjs`**

```js
import { competences } from './data.mjs';
import { selectionner } from './calculs.mjs';
const noms = selectionner(competences, 3).map(({ nom }) => nom);
console.log(`Compétences : ${noms.join(', ')}`);
```

Commande : `node main.mjs`. Sortie : `Compétences : CSS, JavaScript`.

## Pourquoi cette solution ?

`toSorted` retourne un nouveau tableau sans modifier celui créé par `filter`. Ce découpage est proche de ce que nous ferons plus tard entre composants, données et services.

## Test et variante

Change le seuil à 2 puis vérifie l’ordre CSS, HTML, JavaScript.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.

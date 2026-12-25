# Corrigé 01 — Calculer des prix TTC

> À lire après une tentative réelle du TP.

## Démarche

La solution respecte l’énoncé et peut être comparée à ta propre démarche.

## Solution JavaScript

```js
const prixHT = [12, 25, 40];
 const prixTTC = prixHT.map((prix) => prix * 1.2);
 console.log('HT :', prixHT);
 console.log('TTC :', prixTTC);
```

## Exécuter et vérifier

Exécute [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP01-solution.js|le fichier solution]] avec `node CH07-TP01-solution.js`.

- [ ] Le tableau initial reste `[12, 25, 40]`.
- [ ] Les montants TTC valent `14.4`, `30`, `48`.

## Erreurs possibles

- Confondre `map` (transformation) et `forEach` (action).
- Modifier par erreur l’original, notamment avec `sort`.

**Retour :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/TP/TP 01 - Calculer des prix TTC|revenir à l’énoncé]].

# TP 06 — Modules : construire un mini catalogue de compétences

**Chapitre :** 02 · **Niveau :** Défi

## Contexte

Tu veux séparer les données du traitement dans deux modules et afficher uniquement les compétences reconnues.

## Ta mission

Crée `data.mjs` exportant un tableau de trois compétences `{ id, nom, niveau }`. Crée `calculs.mjs` exportant `selectionner(competences, min)` qui filtre par niveau puis trie par nom. Dans `main.mjs`, importe les deux, affiche `Compétences : CSS, JavaScript` lorsque le seuil est 3. Utilise les données du point de départ.

## Point de départ

```js
// data.mjs : HTML niveau 2, JavaScript niveau 4, CSS niveau 3.
// main.mjs : seuil = 3.
```

## Critères de réussite

Les trois fichiers sont exécutables ; l’import fonctionne ; les résultats sont triés alphabétiquement.

<details>
<summary>Indice (à consulter seulement si bloqué)</summary>

Dans `main.mjs`, les imports contiennent `./` et l’extension `.mjs`.

</details>

## Avant de consulter le corrigé

- [ ] J’ai produit ma propre réponse ou mon propre programme.
- [ ] J’ai comparé le résultat aux critères de réussite.
- [ ] Je sais expliquer la méthode.

**Corrigé :** [[01 - Fondamentaux/02 - JavaScript moderne/Corriges/Corrige 06 - Modules : construire un mini catalogue de compétences|ouvrir après avoir essayé]] · **Retour :** [[01 - Fondamentaux/02 - JavaScript moderne/00 - Parcours|parcours du chapitre]]

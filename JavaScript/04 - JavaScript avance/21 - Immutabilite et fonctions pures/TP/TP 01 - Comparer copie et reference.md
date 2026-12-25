# TP 21-01 — Comparer copie et reference

**Difficulté :** Découverte · **Durée indicative :** 15 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Écrire `renommerProduit(produit,nom)` qui renvoie un nouvel objet avec un autre nom, sans modifier l’entrée.

## Consignes

1. La copie est un autre objet.
2. Les propriétés non changées sont conservées.
3. L’original ne change pas après l’appel.

## Exemple de comportement

```js
renommerProduit({id:1,nom:'A'},'B') // {id:1,nom:'B'}
```

## Travail demandé

1. Ouvrir **`Code/CH21-TP01-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH21-TP01-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] La copie est un autre objet.
- [ ] Les propriétés non changées sont conservées.
- [ ] L’original ne change pas après l’appel.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> Un objet est accessible par référence. L’opérateur spread crée une copie superficielle.

## Navigation

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/Corriges/Corrige 01 - Comparer copie et reference|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

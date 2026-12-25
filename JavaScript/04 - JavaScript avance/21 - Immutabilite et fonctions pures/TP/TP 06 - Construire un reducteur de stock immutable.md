# TP 21-06 — Construire un reducteur de stock immutable

**Difficulté :** Défi autonome · **Durée indicative :** 50 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Créer `appliquerAction(stock,action)` avec les actions `ajouter`, `vendre` et `corriger`. Chaque action produit un nouvel état sans modifier l’ancien.

## Consignes

1. `ajouter` crée un produit ou augmente le stock existant (id, nom, quantité).
2. `vendre` refuse une quantité supérieure au stock disponible.
3. `corriger` remplace la quantité d’un produit existant.
4. Une action inconnue et une quantité invalide déclenchent une erreur.
5. Les produits non concernés conservent leurs valeurs.

## Exemple de comportement

```js
appliquerAction([{id:'a',nom:'Stylo',quantite:2}],{type:'vendre',id:'a',quantite:1})
```

## Travail demandé

1. Ouvrir **`Code/CH21-TP06-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH21-TP06-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] `ajouter` crée un produit ou augmente le stock existant (id, nom, quantité).
- [ ] `vendre` refuse une quantité supérieure au stock disponible.
- [ ] `corriger` remplace la quantité d’un produit existant.
- [ ] Une action inconnue et une quantité invalide déclenchent une erreur.
- [ ] Les produits non concernés conservent leurs valeurs.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> Séparer validation, recherche de l’élément et calcul d’un nouvel état avec `map` ou spread.

## Navigation

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/Corriges/Corrige 06 - Construire un reducteur de stock immutable|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

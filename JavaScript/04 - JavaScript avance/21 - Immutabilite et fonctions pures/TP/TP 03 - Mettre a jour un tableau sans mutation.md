# TP 21-03 — Mettre a jour un tableau sans mutation

**Difficulté :** Intermédiaire · **Durée indicative :** 25 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Créer `ajouter`, `retirer` et `changerQuantite` pour un panier représenté par un tableau d’objets.

## Consignes

1. Aucune méthode ne modifie le tableau d’entrée.
2. `retirer` supprime toutes les lignes correspondant à l’id.
3. `changerQuantite` retourne de nouveaux objets seulement pour les lignes modifiées.
4. Quantité entière strictement positive.

## Exemple de comportement

```js
changerQuantite([{id:'a',quantite:1}],'a',2) // [{id:'a',quantite:2}]
```

## Travail demandé

1. Ouvrir **`Code/CH21-TP03-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH21-TP03-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] Aucune méthode ne modifie le tableau d’entrée.
- [ ] `retirer` supprime toutes les lignes correspondant à l’id.
- [ ] `changerQuantite` retourne de nouveaux objets seulement pour les lignes modifiées.
- [ ] Quantité entière strictement positive.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> `[...lignes, item]`, `filter` et `map` retournent des tableaux distincts.

## Navigation

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/Corriges/Corrige 03 - Mettre a jour un tableau sans mutation|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

# TP 21-04 — Composer un pipeline de calculs purs

**Difficulté :** Intermédiaire · **Durée indicative :** 30 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Écrire `totalPayeCentimes(commandes)` qui filtre les commandes payées et calcule le total en centimes.

## Consignes

1. Une commande a `statut` et `montantCentimes`.
2. Ignorer les commandes non payées.
3. Ne pas muter les commandes.
4. Utiliser `filter` puis `reduce` et vérifier les montants payés.

## Exemple de comportement

```js
totalPayeCentimes([{statut:'payee',montantCentimes:500},{statut:'brouillon',montantCentimes:200}]) // 500
```

## Travail demandé

1. Ouvrir **`Code/CH21-TP04-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH21-TP04-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] Une commande a `statut` et `montantCentimes`.
- [ ] Ignorer les commandes non payées.
- [ ] Ne pas muter les commandes.
- [ ] Utiliser `filter` puis `reduce` et vérifier les montants payés.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> Une fonction pure retourne toujours le même résultat pour les mêmes entrées, sans effet de bord.

## Navigation

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/Corriges/Corrige 04 - Composer un pipeline de calculs purs|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

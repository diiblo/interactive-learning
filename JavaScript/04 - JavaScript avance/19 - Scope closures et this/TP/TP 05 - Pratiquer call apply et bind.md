# TP 19-05 — Pratiquer call apply et bind

**Difficulté :** Avancé · **Durée indicative :** 35 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Implémenter `calculerMontant(prix, quantite)` avec un contexte `this.tva`, puis `comparaisonTaxe(prix, quantite)` qui calcule un montant via `call`, `apply` et `bind`.

## Consignes

1. Le taux de taxe utilisé est 0,2.
2. Les trois techniques renvoient le même résultat.
3. Aucune affectation globale de `this` ni modification de contexte.

## Exemple de comportement

```js
comparaisonTaxe(10,2) // {call:24,apply:24,bind:24}
```

## Travail demandé

1. Ouvrir **`Code/CH19-TP05-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH19-TP05-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] Le taux de taxe utilisé est 0,2.
- [ ] Les trois techniques renvoient le même résultat.
- [ ] Aucune affectation globale de `this` ni modification de contexte.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> `call(obj,arg1,arg2)` ; `apply(obj,[arg1,arg2])` ; `bind(obj)` retourne une fonction.

## Navigation

[[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/19 - Scope closures et this/Corriges/Corrige 05 - Pratiquer call apply et bind|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

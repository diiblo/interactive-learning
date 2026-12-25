# TP 20-03 — Modeliser un livre avec class

**Difficulté :** Intermédiaire · **Durée indicative :** 25 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Créer la classe `Livre` avec constructeur `titre, auteur`, une méthode `decrire()` et un getter `identite`.

## Consignes

1. Trim des chaînes ; valeurs vides refusées.
2. `decrire` retourne `titre — auteur`.
3. `identite` renvoie une chaîne calculée, sans nouveau champ mémorisé.

## Exemple de comportement

```js
new Livre('Dune','Herbert').identite // 'Dune (Herbert)'
```

## Travail demandé

1. Ouvrir **`Code/CH20-TP03-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH20-TP03-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] Trim des chaînes ; valeurs vides refusées.
- [ ] `decrire` retourne `titre — auteur`.
- [ ] `identite` renvoie une chaîne calculée, sans nouveau champ mémorisé.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> Le getter s’écrit `get identite(){...}`, sans parenthèses lors de sa lecture.

## Navigation

[[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/Corriges/Corrige 03 - Modeliser un livre avec class|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

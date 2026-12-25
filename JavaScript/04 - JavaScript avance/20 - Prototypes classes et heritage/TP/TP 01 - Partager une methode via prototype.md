# TP 20-01 — Partager une methode via prototype

**Difficulté :** Découverte · **Durée indicative :** 15 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Écrire un constructeur `Produit(nom,prix)` et une méthode `description()` sur `Produit.prototype`.

## Consignes

1. Nom non vide et prix fini positif ou nul.
2. Deux instances partagent exactement la même référence de méthode.
3. Chaque instance garde ses propres données.

## Exemple de comportement

```js
new Produit('Stylo',2).description() // 'Stylo : 2.00 €'
```

## Travail demandé

1. Ouvrir **`Code/CH20-TP01-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH20-TP01-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] Nom non vide et prix fini positif ou nul.
- [ ] Deux instances partagent exactement la même référence de méthode.
- [ ] Chaque instance garde ses propres données.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> La méthode ne doit pas être recréée dans le constructeur.

## Navigation

[[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/Corriges/Corrige 01 - Partager une methode via prototype|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

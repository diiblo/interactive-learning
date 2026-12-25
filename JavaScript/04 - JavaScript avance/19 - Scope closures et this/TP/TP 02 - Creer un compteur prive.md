# TP 19-02 — Creer un compteur prive

**Difficulté :** Découverte · **Durée indicative :** 20 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Écrire `creerCompteur(depart, pas)` qui renvoie `incrementer`, `decrementer`, `valeur` et `reinitialiser` sans exposer directement la variable interne.

## Consignes

1. `pas` doit être un nombre fini strictement positif, sinon `RangeError`.
2. Les appels à `incrementer` et `decrementer` changent le nombre conservé en closure.
3. `reinitialiser` revient à la valeur de départ, sans affecter un second compteur.

## Exemple de comportement

```js
const c=creerCompteur(10,2); c.incrementer(); c.valeur(); // 12
```

## Travail demandé

1. Ouvrir **`Code/CH19-TP02-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH19-TP02-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] `pas` doit être un nombre fini strictement positif, sinon `RangeError`.
- [ ] Les appels à `incrementer` et `decrementer` changent le nombre conservé en closure.
- [ ] `reinitialiser` revient à la valeur de départ, sans affecter un second compteur.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> Déclare `let courant = depart` dans la fabrique, puis renvoie un objet de fonctions.

## Navigation

[[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/19 - Scope closures et this/Corriges/Corrige 02 - Creer un compteur prive|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

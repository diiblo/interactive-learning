# TP 19-03 — Capturer le bon indice dans une boucle

**Difficulté :** Intermédiaire · **Durée indicative :** 25 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Écrire `fabriquerActions(titres)` : renvoyer un tableau de fonctions qui restituent `{index, titre}` pour l’élément correspondant.

## Consignes

1. Un tableau de 3 titres crée 3 fonctions.
2. Chaque fonction doit conserver son propre indice, même exécutée après la boucle.
3. Le tableau d’entrée reste inchangé.

## Exemple de comportement

```js
fabriquerActions(['A','B'])[1]() // {index:1,titre:'B'}
```

## Travail demandé

1. Ouvrir **`Code/CH19-TP03-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH19-TP03-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] Un tableau de 3 titres crée 3 fonctions.
- [ ] Chaque fonction doit conserver son propre indice, même exécutée après la boucle.
- [ ] Le tableau d’entrée reste inchangé.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> Utilise `let` ou le paramètre de `map` ; évite `var` partagé par toute la boucle.

## Navigation

[[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/19 - Scope closures et this/Corriges/Corrige 03 - Capturer le bon indice dans une boucle|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

# TP 21-05 — Trier sans modifier la source

**Difficulté :** Avancé · **Durée indicative :** 35 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Écrire `classement(notes)` qui retourne une nouvelle liste des notes triées par score décroissant, puis par nom alphabétique si égalité.

## Consignes

1. La liste d’origine reste dans l’ordre de départ.
2. Une valeur de score identique est départagée par `localeCompare` sur le nom.
3. Les objets d’entrée ne sont pas modifiés.

## Exemple de comportement

```js
classement([{nom:'Ana',score:5},{nom:'Zoé',score:8}])[0].nom // 'Zoé'
```

## Travail demandé

1. Ouvrir **`Code/CH21-TP05-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH21-TP05-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] La liste d’origine reste dans l’ordre de départ.
- [ ] Une valeur de score identique est départagée par `localeCompare` sur le nom.
- [ ] Les objets d’entrée ne sont pas modifiés.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> `sort` modifie son tableau ; trie une copie avec `[...notes].sort(...)`.

## Navigation

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/Corriges/Corrige 05 - Trier sans modifier la source|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

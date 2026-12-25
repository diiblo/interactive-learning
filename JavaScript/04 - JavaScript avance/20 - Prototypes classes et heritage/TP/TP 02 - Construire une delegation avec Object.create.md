# TP 20-02 — Construire une delegation avec Object.create

**Difficulté :** Découverte · **Durée indicative :** 20 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Créer `creerEmploye(nom)` à partir de `personnePrototype` avec `Object.create`, et observer propriétés propres et propriétés héritées.

## Consignes

1. La méthode `saluer()` est partagée par délégation.
2. `nom` doit être une propriété propre de chaque employé.
3. L’objet prototype ne doit pas recevoir de nom lors des créations.

## Exemple de comportement

```js
creerEmploye('Zoé').saluer() // 'Bonjour Zoé'
```

## Travail demandé

1. Ouvrir **`Code/CH20-TP02-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH20-TP02-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] La méthode `saluer()` est partagée par délégation.
- [ ] `nom` doit être une propriété propre de chaque employé.
- [ ] L’objet prototype ne doit pas recevoir de nom lors des créations.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> `Object.create(prototype)` crée un nouvel objet dont le prototype est l’objet transmis.

## Navigation

[[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/Corriges/Corrige 02 - Construire une delegation avec Object.create|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

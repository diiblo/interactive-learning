# TP 19-04 — Comprendre this et bind

**Difficulté :** Intermédiaire · **Durée indicative :** 30 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Créer `creerCarte(nom, role)` avec une méthode normale `presentation()` utilisant `this`, et `obtenirPresentation()` renvoyant une fonction liée avec `bind`.

## Consignes

1. `carte.presentation()` utilise le contexte de `carte`.
2. La fonction extraite par `obtenirPresentation()` doit fonctionner sans objet à gauche.
3. L’affichage contient exactement le nom et le rôle.

## Exemple de comportement

```js
creerCarte('Lina','dev').obtenirPresentation()() // 'Lina — dev'
```

## Travail demandé

1. Ouvrir **`Code/CH19-TP04-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH19-TP04-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] `carte.presentation()` utilise le contexte de `carte`.
- [ ] La fonction extraite par `obtenirPresentation()` doit fonctionner sans objet à gauche.
- [ ] L’affichage contient exactement le nom et le rôle.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> `this` dépend du mode d’appel d’une fonction normale. `.bind(carte)` fixe son contexte.

## Navigation

[[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/19 - Scope closures et this/Corriges/Corrige 04 - Comprendre this et bind|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

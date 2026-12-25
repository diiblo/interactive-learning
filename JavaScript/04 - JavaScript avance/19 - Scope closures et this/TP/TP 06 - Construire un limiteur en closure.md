# TP 19-06 — Construire un limiteur en closure

**Difficulté :** Défi autonome · **Durée indicative :** 50 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Créer `creerLimiteur(max)` qui donne `executer(fonction, ...arguments)`, `restant()` et `reinitialiser()` ; exécuter au maximum `max` appels réussis.

## Consignes

1. Paramètre `max` entier positif.
2. Un dépassement déclenche `Error` sans lancer la fonction.
3. Un callback qui échoue ne consomme pas de quota.
4. La réinitialisation restitue le quota initial.

## Exemple de comportement

```js
const l=creerLimiteur(2); l.executer(x=>x*2,3) // 6
```

## Travail demandé

1. Ouvrir **`Code/CH19-TP06-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH19-TP06-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] Paramètre `max` entier positif.
- [ ] Un dépassement déclenche `Error` sans lancer la fonction.
- [ ] Un callback qui échoue ne consomme pas de quota.
- [ ] La réinitialisation restitue le quota initial.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> Utiliser un nombre privé `utilises`; incrémenter uniquement après le retour réussi du callback.

## Navigation

[[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/19 - Scope closures et this/Corriges/Corrige 06 - Construire un limiteur en closure|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

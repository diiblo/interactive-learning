# TP 20-05 — Heriter et personnaliser une methode

**Difficulté :** Avancé · **Durée indicative :** 35 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Créer `Utilisateur` et `Administrateur extends Utilisateur`. Les deux possèdent `decrire()`, avec une version spécialisée chez Administrateur.

## Consignes

1. La classe fille réutilise la validation et l’initialisation de la classe mère via `super`.
2. `Administrateur.decrire()` emploie `super.decrire()`.
3. L’héritage fonctionne avec `instanceof`.

## Exemple de comportement

```js
new Administrateur('Sam','audit').decrire() // 'Sam [admin : audit]'
```

## Travail demandé

1. Ouvrir **`Code/CH20-TP05-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH20-TP05-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] La classe fille réutilise la validation et l’initialisation de la classe mère via `super`.
- [ ] `Administrateur.decrire()` emploie `super.decrire()`.
- [ ] L’héritage fonctionne avec `instanceof`.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> `super()` doit être appelé dans le constructeur de la classe fille avant toute utilisation de `this`.

## Navigation

[[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/Corriges/Corrige 05 - Heriter et personnaliser une methode|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

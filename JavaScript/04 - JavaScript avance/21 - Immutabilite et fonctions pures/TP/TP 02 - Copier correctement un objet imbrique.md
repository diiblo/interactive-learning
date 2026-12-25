# TP 21-02 — Copier correctement un objet imbrique

**Difficulté :** Découverte · **Durée indicative :** 20 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Écrire `changerVille(client,ville)` qui renvoie un nouveau client et une nouvelle adresse, sans modifier l’original.

## Consignes

1. Copier l’objet client.
2. Copier aussi l’objet `adresse` imbriqué.
3. Les autres champs restent identiques.

## Exemple de comportement

```js
changerVille({nom:'A',adresse:{ville:'Lyon',cp:'69000'}},'Paris')
```

## Travail demandé

1. Ouvrir **`Code/CH21-TP02-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH21-TP02-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] Copier l’objet client.
- [ ] Copier aussi l’objet `adresse` imbriqué.
- [ ] Les autres champs restent identiques.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> Une copie superficielle de `client` ne suffit pas si tu modifies ensuite `adresse.ville`.

## Navigation

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/Corriges/Corrige 02 - Copier correctement un objet imbrique|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

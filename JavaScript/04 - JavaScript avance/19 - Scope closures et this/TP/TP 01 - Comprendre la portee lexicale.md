# TP 19-01 — Comprendre la portee lexicale

**Difficulté :** Découverte · **Durée indicative :** 15 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Écrire `creerEtiquette(prefixe)` qui renvoie une fonction de formatage conservant son préfixe. Deux fabriques doivent rester indépendantes.

## Consignes

1. Un préfixe est capturé au moment de la création.
2. Le nom fourni au formatage est converti en texte sans modifier la valeur externe.
3. Créer deux étiquettes ne doit pas partager le même préfixe.

## Exemple de comportement

```js
creerEtiquette('DEV')('Mina') // 'DEV : Mina'
```

## Travail demandé

1. Ouvrir **`Code/CH19-TP01-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH19-TP01-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] Un préfixe est capturé au moment de la création.
- [ ] Le nom fourni au formatage est converti en texte sans modifier la valeur externe.
- [ ] Créer deux étiquettes ne doit pas partager le même préfixe.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> La fonction retournée continue de lire le paramètre `prefixe` de sa fonction parente.

## Navigation

[[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/19 - Scope closures et this/Corriges/Corrige 01 - Comprendre la portee lexicale|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

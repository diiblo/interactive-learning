# TP 20-04 — Encapsuler un solde avec champ prive

**Difficulté :** Intermédiaire · **Durée indicative :** 30 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Créer une classe `Compte` dont le solde est un champ privé `#solde` et qui offre `crediter`, `debiter` et `solde` en lecture.

## Consignes

1. Solde initial non négatif.
2. Crédit et débit strictement positifs.
3. Débit supérieur au solde refusé, sans modifier le solde.
4. Aucun accès direct au champ privé depuis l’extérieur.

## Exemple de comportement

```js
const c=new Compte(20); c.debiter(5); c.solde // 15
```

## Travail demandé

1. Ouvrir **`Code/CH20-TP04-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH20-TP04-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] Solde initial non négatif.
- [ ] Crédit et débit strictement positifs.
- [ ] Débit supérieur au solde refusé, sans modifier le solde.
- [ ] Aucun accès direct au champ privé depuis l’extérieur.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> Un champ `#solde` n’est accessible que dans le corps de la classe, contrairement à `_solde`.

## Navigation

[[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/Corriges/Corrige 04 - Encapsuler un solde avec champ prive|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

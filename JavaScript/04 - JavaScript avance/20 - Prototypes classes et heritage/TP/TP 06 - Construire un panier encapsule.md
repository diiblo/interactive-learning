# TP 20-06 — Construire un panier encapsule

**Difficulté :** Défi autonome · **Durée indicative :** 50 minutes · **Environnement :** Node.js (aucune dépendance npm).

## Objectif

Créer une classe `Panier` qui ajoute ou retire des produits et calcule un total en centimes. Les articles internes ne doivent pas être modifiables de l’extérieur.

## Consignes

1. `ajouter(id,prixCentimes,quantite)` cumule les quantités pour une référence existante.
2. `retirer(id)` enlève l’article si présent.
3. `lignes` renvoie une copie des lignes, pas les objets internes.
4. Prix entier non négatif et quantité entière positive requis.

## Exemple de comportement

```js
const p=new Panier();p.ajouter('a',250,2);p.totalCentimes // 500
```

## Travail demandé

1. Ouvrir **`Code/CH20-TP06-depart.js`** (dossier du chapitre) dans VS Code.
2. Remplacer les commentaires `TODO` sans consulter le fichier de solution.
3. Ajouter temporairement des `console.log` pour vérifier le résultat de l'exemple.
4. Tester un cas ordinaire, un cas limite et les conditions indiquées dans les consignes.
5. Exécuter le fichier avec `node "CH20-TP06-depart.js"` depuis son dossier, ou avec le chemin complet depuis la racine du coffre.
6. Quand le programme fonctionne, comparer avec le corrigé et justifier chaque choix.

## Critères d'acceptation

- [ ] `ajouter(id,prixCentimes,quantite)` cumule les quantités pour une référence existante.
- [ ] `retirer(id)` enlève l’article si présent.
- [ ] `lignes` renvoie une copie des lignes, pas les objets internes.
- [ ] Prix entier non négatif et quantité entière positive requis.
- [ ] Les essais ne modifient pas involontairement un état extérieur.
- [ ] Je peux expliquer le résultat sans regarder le corrigé.

## Indice (à lire après une première tentative)

> Stocker les lignes dans un champ privé `#lignes`; renvoyer un `map` de copies.

## Navigation

[[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Retour au parcours]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/Corriges/Corrige 06 - Construire un panier encapsule|Corrigé détaillé]] · [[01 - Tableau de bord|Tableau de bord]]

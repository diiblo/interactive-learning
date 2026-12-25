# TP 06 — Mini-projet inventaire magasin

> **Chapitre 06 · Atelier 6/6 · Durée indicative : 50 min · Niveau : Mini-projet**

## Mission

Assembler produits, recherches, ventes et valorisation du stock.

## Préparer le travail

1. Révise [[01 - Fondamentaux/06 - Tableaux et objets/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP06-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Définis trois produits : (1, "Stylo", 2 €, stock 10), (2, "Cahier", 5 €, stock 4), (3, "Classeur", 8 €, stock 2).
2. Écris une fonction `trouverProduit(inventaire, id)` qui retourne un objet ou `null`.
3. Écris une fonction `vendre(inventaire, id, quantite)` qui retourne `true` ou `false` et ne permet jamais un stock négatif.
4. Écris `valeurStock(inventaire)` pour additionner `prix * stock` de tous les articles.
5. Simule la vente de 3 stylos et 2 cahiers, puis refuse la vente de 99 classeurs.
6. Affiche le résultat de ces ventes et la valeur restante de l’inventaire.

## Critères de réussite

- [ ] Les ventes réussies modifient uniquement les bons produits.
- [ ] Après les ventes : stocks 7, 2, 2 et valeur totale 40 €.
- [ ] La vente refusée ne modifie aucun stock.

## Scénarios à vérifier

- Avec inventaire vide, valeurStock([]) → 0.
- Un produit absent ou une quantité 0 provoque une vente refusée.

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Commence par la recherche ; réutilise-la dans `vendre`. La valeur du stock exige une boucle et un accumulateur.

## Pour aller plus loin

Ajouter un contrôleur de doublons lors d’un ajout de produit.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/06 - Tableaux et objets/Corriges/Corrige 06 - Mini-projet inventaire magasin|Corrigé du TP 06]] · [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP06-solution.js|Code exécutable]].

# TP 06 — Mini-tableau de bord de stock

> **Chapitre 08 · Atelier 6/6 · Durée indicative : 55 min · Apprentissage par la pratique**

## Mission

Rendre une liste de produits et son état vide, avec mise à jour propre du DOM.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/08 - Manipuler le DOM/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP06-index.html|la page de départ]] dans le navigateur. Elle charge automatiquement le script [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP06-depart.js|à compléter]]. Recharge la page après chaque modification (F12 pour la console).
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Utilise les trois produits fournis.
2. Écris `afficherProduits(liste)` qui vide d’abord le conteneur avec `replaceChildren()`.
3. Affiche une carte par produit, nom et stock.
4. Ajoute une classe `important` si le stock vaut 0.
5. Écris `mettreAJourResume(liste)` pour le nombre de produits et les ruptures.
6. Appelle les fonctions avec la liste, puis teste `afficherProduits([])` dans la console.

## Critères de réussite

- [ ] Trois cartes et un résumé « 3 produits, 1 rupture » apparaissent.
- [ ] L’appel sur une liste vide affiche un message sans cartes obsolètes.
- [ ] Le rendu ne fait pas confiance à du HTML venu des données.

## Cas à vérifier

- Deux rendus successifs ne dupliquent pas les éléments.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> Utilise `replaceChildren()` puis `createElement`.

## Défi facultatif

Affiche le total de valeur du stock.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/08 - Manipuler le DOM/Corriges/Corrige 06 - Mini-tableau de bord de stock|ouvrir le corrigé]].

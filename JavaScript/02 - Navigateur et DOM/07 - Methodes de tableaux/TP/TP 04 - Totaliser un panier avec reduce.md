# TP 04 — Totaliser un panier avec reduce

> **Chapitre 07 · Atelier 4/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Calculer la somme des lignes d’un panier contenant des quantités.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/07 - Methodes de tableaux/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP04-depart.js|le fichier de départ]], copie-le et complète-le. Lance `node CH07-TP04-depart.js` depuis le dossier de travail.
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Prépare les trois lignes fournies.
2. Écris `totalPanier(lignes)` avec `reduce` et une valeur initiale `0`.
3. Affiche le total et teste un panier vide.

## Critères de réussite

- [ ] Le panier fourni vaut 21 €.
- [ ] `totalPanier([])` retourne 0, sans erreur.

## Cas à vérifier

- Les lignes avec quantité 0 ne contribuent pas au total.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> L’accumulateur devient `total + ligne.prix * ligne.quantite`.

## Défi facultatif

Ajoute un `map` qui produit des sous-totaux par ligne.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/Corriges/Corrige 04 - Totaliser un panier avec reduce|ouvrir le corrigé]].

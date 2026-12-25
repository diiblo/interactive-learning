# TP 05 — Copier un produit sans le muter

> **Chapitre 07 · Atelier 5/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Utiliser la destructuration et `...` pour créer une fiche dérivée.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/07 - Methodes de tableaux/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP05-depart.js|le fichier de départ]], copie-le et complète-le. Lance `node CH07-TP05-depart.js` depuis le dossier de travail.
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Déstructure `nom`, `prix` et `stock` de l’objet initial.
2. Crée un nouvel objet en remplaçant seulement `prix` avec `...produit`.
3. Crée un nouveau tableau avec l’objet mis à jour et un deuxième produit.
4. Vérifie que l’ancien prix n’a pas changé.

## Critères de réussite

- [ ] Le prix initial reste 30 €.
- [ ] Le prix dans la nouvelle fiche devient 27 €.
- [ ] Les deux objets sont des références distinctes.

## Cas à vérifier

- Les propriétés non modifiées sont conservées.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> Dans `{ ...produit, prix: 27 }`, la propriété écrite **après** le spread l’emporte.

## Défi facultatif

Explique pourquoi le spread ne fait qu’une copie superficielle.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/Corriges/Corrige 05 - Copier un produit sans le muter|ouvrir le corrigé]].

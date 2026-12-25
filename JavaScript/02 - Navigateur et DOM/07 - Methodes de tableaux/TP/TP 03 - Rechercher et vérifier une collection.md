# TP 03 — Rechercher et vérifier une collection

> **Chapitre 07 · Atelier 3/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Trouver un produit précis et détecter la présence de ruptures de stock.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/07 - Methodes de tableaux/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP03-depart.js|le fichier de départ]], copie-le et complète-le. Lance `node CH07-TP03-depart.js` depuis le dossier de travail.
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Déclare trois objets avec `id`, `nom` et `stock`.
2. Écris `trouverProduit(id)` avec `find` ; retourne `null` en cas d’absence.
3. Calcule `rupture` avec `some`.
4. Affiche une recherche valide et une recherche invalide.

## Critères de réussite

- [ ] `trouverProduit(2)` retrouve Cahier.
- [ ] `trouverProduit(99)` retourne `null`.
- [ ] `rupture` vaut `true` si au moins un stock est nul.

## Cas à vérifier

- Le code reste correct si les produits sont vides.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> `find` retourne `undefined` si aucun objet ne correspond ; `?? null` peut normaliser le résultat.

## Défi facultatif

Teste également `every` pour savoir si tous les prix sont positifs.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/Corriges/Corrige 03 - Rechercher et vérifier une collection|ouvrir le corrigé]].

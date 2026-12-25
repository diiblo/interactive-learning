# TP 06 — Mini-rapport d’inventaire

> **Chapitre 07 · Atelier 6/6 · Durée indicative : 55 min · Apprentissage par la pratique**

## Mission

Combiner `filter`, `map`, `reduce`, destructuration, spread et `sort` dans un rapport exploitable.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/07 - Methodes de tableaux/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP06-depart.js|le fichier de départ]], copie-le et complète-le. Lance `node CH07-TP06-depart.js` depuis le dossier de travail.
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Partir du catalogue initial fourni.
2. Créer `produitsDisponibles` (stock strictement positif).
3. Calculer la valeur du stock via `reduce`.
4. Construire une liste de noms triés alphabétiquement **sans modifier** le tableau d’origine.
5. Produire un nouveau tableau avec les prix augmentés de 10 %, sans modifier les produits d’origine.
6. Afficher le nombre disponible, la valeur, les noms triés et le premier prix revalorisé.

## Critères de réussite

- [ ] 3 produits disponibles, valeur totale du stock : 75 €.
- [ ] Le tri n’altère pas l’ordre de `produits`.
- [ ] Le premier produit initial reste à 2 €.

## Cas à vérifier

- Avec un catalogue vide, le total vaut 0 et les listes sont vides.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> Copie avant `sort` : `[...produits]` ou utilise `toSorted` si disponible.

## Défi facultatif

Écris une fonction `rapport(catalogue)` qui retourne un objet réutilisable.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/Corriges/Corrige 06 - Mini-rapport d’inventaire|ouvrir le corrigé]].

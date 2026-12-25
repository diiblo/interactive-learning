# TP 03 — Afficher une liste avec des clés stables

**Chapitre 05 · Niveau : Application · Mode : apprentissage par la pratique**

## Compétence visée

Transformer des données avec map et choisir des clés durables.

## Mission

Pars d’un tableau de trois projets avec des identifiants `p1`, `p2`, `p3`, un titre et une catégorie. Utilise `map()` pour afficher un `<li>` par projet. Chaque élément doit avoir `key={projet.id}`. Ajoute ensuite un projet au début du tableau et explique pourquoi une clé de position serait moins fiable.

## Point de départ et contraintes

Exemple de donnée : `{ id: "p1", titre: "Portfolio", categorie: "Web" }`.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] Une seule expression map génère toutes les lignes.
- [ ] Les keys sont basées sur id et non sur index.
- [ ] L’ajout d’un projet ne requiert aucune nouvelle ligne JSX.

## Indice (à lire seulement si bloqué)

Construis d’abord `const projets = [...]` hors du composant.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/05 - Props listes et conditions/Corriges/Corrige 03 - Afficher une liste avec des clés stables|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/05 - Props listes et conditions/00 - Parcours|retour]]

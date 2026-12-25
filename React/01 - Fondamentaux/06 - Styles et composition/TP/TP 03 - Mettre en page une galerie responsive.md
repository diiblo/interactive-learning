# TP 03 — Mettre en page une galerie responsive

**Chapitre 06 · Niveau : Application · Mode : apprentissage par la pratique**

## Compétence visée

Adapter une grille CSS au mobile et au bureau.

## Mission

Affiche trois cartes de projets dans une `.gallery`. Sur mobile, une seule colonne ; à partir de 768 px, deux colonnes ; à partir de 1100 px, trois colonnes. Utilise `minmax(0,1fr)` et un `gap`. Vérifie visuellement une fenêtre de 375 px et une de 1280 px.

## Point de départ et contraintes

Réutilise les cartes du TP 02. Ne fixe pas de largeur en pixels pour chaque carte.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] À 375 px les cartes ne débordent pas horizontalement.
- [ ] À 800 px deux colonnes sont possibles.
- [ ] À 1280 px trois colonnes sont possibles.

## Indice (à lire seulement si bloqué)

Media query : `@media (min-width: 48rem)` (avec 16 px de base, soit environ 768 px).

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/06 - Styles et composition/Corriges/Corrige 03 - Mettre en page une galerie responsive|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|retour]]

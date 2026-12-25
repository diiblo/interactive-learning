# TP 01 — Créer un thème CSS cohérent

**Chapitre 06 · Niveau : Découverte · Mode : apprentissage par la pratique**

## Compétence visée

Centraliser les choix visuels dans des variables CSS.

## Mission

Dans `src/index.css`, définis quatre variables : `--surface`, `--texte`, `--accent`, `--rayon`. Dans `App.css`, crée une classe `.card` utilisant au moins trois de ces variables. Ajoute deux cartes au portfolio, avec la même présentation sans recopier les valeurs.

## Point de départ et contraintes

Pas de librairie de styles. Garde les styles globaux simples et vérifie les imports dans `main.jsx` et `App.jsx`.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] Les variables se trouvent dans `:root`.
- [ ] Les deux cartes héritent d’un style commun.
- [ ] Modifier `--accent` change les éléments ciblés sans reprendre tous les sélecteurs.

## Indice (à lire seulement si bloqué)

CSS : `color: var(--texte);` et `border-radius: var(--rayon);`.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/06 - Styles et composition/Corriges/Corrige 01 - Créer un thème CSS cohérent|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|retour]]

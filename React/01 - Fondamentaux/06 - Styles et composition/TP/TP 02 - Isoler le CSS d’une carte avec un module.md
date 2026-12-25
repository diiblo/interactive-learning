# TP 02 — Isoler le CSS d’une carte avec un module

**Chapitre 06 · Niveau : Application · Mode : apprentissage par la pratique**

## Compétence visée

Éviter les collisions de styles entre composants.

## Mission

Crée `ProjectCard.module.css` avec `.card` et `.title`. Importe ce fichier dans `ProjectCard.jsx` et applique les classes via `styles.card` et `styles.title`. Vérifie qu’une classe globale nommée `.card` n’écrase pas les règles locales du module.

## Point de départ et contraintes

Le composant accepte `{ titre, description }`. Une seule carte dans App suffit à vérifier le module.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] Le nom du fichier se termine par `.module.css`.
- [ ] Les classes sont utilisées via l’objet `styles`.
- [ ] La carte affiche titre et description et reçoit ses styles propres.

## Indice (à lire seulement si bloqué)

Import : `import styles from "./ProjectCard.module.css";`.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/06 - Styles et composition/Corriges/Corrige 02 - Isoler le CSS d’une carte avec un module|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|retour]]

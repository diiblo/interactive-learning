# TP 04 — Composer une section générique avec children

**Chapitre 06 · Niveau : Approfondissement · Mode : apprentissage par la pratique**

## Compétence visée

Passer du contenu JSX à un composant conteneur.

## Mission

Crée `Section.jsx` recevant `{ titre, children, id }`. Il rend un `<section aria-labelledby={id}>`, un `<h2 id={id}>` puis les enfants dans un conteneur. Utilise-le une fois pour un paragraphe et une deuxième fois pour une liste de compétences.

## Point de départ et contraintes

Le `id` doit être distinct pour chaque section afin de conserver des titres accessibles.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] La même fonction Section rend deux contenus différents.
- [ ] Chaque section possède un libellé relié à son titre.
- [ ] Les contenus enfants restent lisibles dans App.

## Indice (à lire seulement si bloqué)

Le JSX entre `<Section>…</Section>` est disponible dans la prop `children`.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/06 - Styles et composition/Corriges/Corrige 04 - Composer une section générique avec children|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|retour]]

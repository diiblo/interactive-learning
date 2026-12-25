# TP 01 — Convertir une fiche HTML en JSX

**Chapitre 04 · Niveau : Découverte · Mode : apprentissage par la pratique**

## Compétence visée

Transformer du HTML en JSX valide sans changer sa sémantique.

## Mission

Dans `src/App.jsx`, crée une fiche qui contient un `<main>`, un titre « ReactLab », un paragraphe portant la classe `intro`, un champ e-mail avec son label associé et une image décorative. Corrige les noms d’attributs, la fermeture des balises et la racine du composant.

## Point de départ et contraintes

Le HTML de départ contient `class="intro"`, `<label for="email">`, `<input type="email">` et `<img src="/logo.svg">`. Tu peux retirer l’image si `/logo.svg` n’existe pas, mais explique alors le choix.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] Le composant compile sans erreur JSX.
- [ ] Le label pointe vers l’input avec un `id` identique.
- [ ] Les balises non textuelles sont fermées et `className` est utilisé.

## Indice (à lire seulement si bloqué)

Commence par un `return (` et termine les balises `input` et `img` par `/>`.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/04 - JSX et composants/Corriges/Corrige 01 - Convertir une fiche HTML en JSX|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/04 - JSX et composants/00 - Parcours|retour]]

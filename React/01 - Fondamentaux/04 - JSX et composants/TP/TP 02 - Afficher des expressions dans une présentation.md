# TP 02 — Afficher des expressions dans une présentation

**Chapitre 04 · Niveau : Découverte · Mode : apprentissage par la pratique**

## Compétence visée

Utiliser les accolades pour produire du contenu à partir de JavaScript.

## Mission

Déclare un objet `profil` avec `prenom: "Alex"`, `anneeDebut: 2024`, `metier: "Développeur frontend"`. Dans un composant `Presentation`, affiche le prénom, le métier et le nombre d’années d’expérience en 2026, calculé dynamiquement. Utilise également une template literal pour une courte phrase.

## Point de départ et contraintes

Le fichier peut contenir `const profil = { ... }` avant le composant. Utilise une année de référence constante de `2026` pour un résultat reproductible.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] Les trois champs du profil sont utilisés.
- [ ] L’expérience affichée vaut 2 ans.
- [ ] Aucune concaténation d’objet brut ni modification du profil.

## Indice (à lire seulement si bloqué)

Le calcul `{anneeCourante - profil.anneeDebut}` est une expression valide.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/04 - JSX et composants/Corriges/Corrige 02 - Afficher des expressions dans une présentation|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/04 - JSX et composants/00 - Parcours|retour]]

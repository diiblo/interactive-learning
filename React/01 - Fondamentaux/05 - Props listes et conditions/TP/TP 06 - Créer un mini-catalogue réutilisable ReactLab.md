# TP 06 — Créer un mini-catalogue réutilisable ReactLab

**Chapitre 05 · Niveau : Défi · Mode : apprentissage par la pratique**

## Compétence visée

Consolider les props, listes et conditions dans une section de portfolio.

## Mission

Déplace les données `projets` dans `src/data/portfolio.js`. Crée `ProjectCard` et `ProjectGallery` dans deux fichiers séparés. La galerie reçoit `projets`, affiche « Aucun projet publié » si la liste filtrée est vide et des cartes sinon. Affiche seulement les projets publiés, avec titre, description et une étiquette selon le niveau `debutant` ou `avance`. Conserve le portfolio du chapitre 04.

## Point de départ et contraintes

Teste avec trois projets (deux publiés, un brouillon) et avec une galerie vide. Tu peux utiliser `export const projets = [...]` pour les données.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] Aucun contenu métier n’est recopié dans les cartes.
- [ ] Deux projets publiés sont visibles, le brouillon ne l’est pas.
- [ ] L’état vide est testé et le build passe.
- [ ] Pas d’état interactif ni de mutation.

## Indice (à lire seulement si bloqué)

`ProjectGallery` effectue le `filter`; `ProjectCard` ne fait qu’afficher les props transmises.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/05 - Props listes et conditions/Corriges/Corrige 06 - Créer un mini-catalogue réutilisable ReactLab|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/05 - Props listes et conditions/00 - Parcours|retour]]

# TP 04 — Filtrer les projets sans changer les données

**Chapitre 05 · Niveau : Application · Mode : apprentissage par la pratique**

## Compétence visée

Utiliser filter et map dans le bon ordre.

## Mission

Avec `projets = [{ id, titre, publie }]`, écris `ListeProjets({ projets, seulementPublies = false })`. Quand l’option est vraie, seuls les projets publiés apparaissent. Sinon, tous apparaissent. Passe deux fois le même tableau en changeant uniquement la prop `seulementPublies`.

## Point de départ et contraintes

Le tableau comprend au moins deux projets publiés et un brouillon. Ne fais pas de `splice` ni de `push` dans le composant.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] Les deux listes n’affichent pas le même nombre d’éléments.
- [ ] Le tableau d’origine conserve ses trois entrées.
- [ ] Les keys sont stables.

## Indice (à lire seulement si bloqué)

Prépare `const visibles = seulementPublies ? projets.filter(...) : projets;`.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/05 - Props listes et conditions/Corriges/Corrige 04 - Filtrer les projets sans changer les données|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/05 - Props listes et conditions/00 - Parcours|retour]]

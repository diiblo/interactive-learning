# TP 05 — Afficher un statut et un état vide

**Chapitre 05 · Niveau : Approfondissement · Mode : apprentissage par la pratique**

## Compétence visée

Choisir une condition lisible pour trois situations.

## Mission

Crée une `ProjectList` qui reçoit un tableau. Si le tableau est vide, affiche « Aucun projet pour le moment ». Sinon, pour chaque projet affiche son titre et « Publié » si `publie` est vrai, ou « Brouillon » sinon. Si `urgent` est vrai, ajoute « Prioritaire ». Teste le composant avec une liste vide et une liste remplie.

## Point de départ et contraintes

Données : `{id: "p1", titre: "Portfolio", publie: true, urgent: false}` ; `{id: "p2", titre: "API", publie: false, urgent: true}`.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] Le message vide est visible sans erreur.
- [ ] Chaque statut est correct et le badge urgent conditionnel.
- [ ] Pas de `0` parasite dans le DOM.

## Indice (à lire seulement si bloqué)

Teste `projets.length === 0` avant le `return` principal ; pour l’urgence, utilise `projet.urgent &&`.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/05 - Props listes et conditions/Corriges/Corrige 05 - Afficher un statut et un état vide|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/05 - Props listes et conditions/00 - Parcours|retour]]

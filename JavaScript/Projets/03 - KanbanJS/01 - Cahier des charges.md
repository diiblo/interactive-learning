# KanbanJS — Cahier des charges

## Contexte

Une petite équipe souhaite organiser ses tâches visuellement. L'application tourne dans le navigateur et conserve les données localement. Un backend n'est **pas** demandé à ce stade.

## Fonctionnalités obligatoires

- Trois colonnes fixes : `todo`, `doing`, `done`.
- Création d'une tâche avec un titre non vide, limité à 100 caractères.
- Déplacement entre colonnes par glisser-déposer **et par sélection clavier/souris**.
- Recherche textuelle insensible à la casse.
- Suppression d'une tâche avec confirmation.
- Compteurs par colonne.
- Conservation des tâches après rechargement via `localStorage`.
- Interface adaptée aux petits écrans et messages d'état visibles.

## Règles métier

1. Identifiant unique obligatoire ; un doublon est refusé.
2. Statut appartenant à `todo`, `doing`, `done`.
3. Titre trimé ; une chaîne vide est interdite.
4. Une modification retourne une **nouvelle liste**, sans muter l'état précédent.
5. Une donnée localement sauvegardée corrompue ne doit pas empêcher le chargement ; l'application démarre alors avec une liste vide.
6. Les libellés saisis par l'utilisateur sont rendus avec `textContent`, jamais `innerHTML`.

## Contraintes

- Pas de React, Vue, Angular, Express ou base SQL.
- Une dépendance npm n'est pas nécessaire.
- Modules ES pour séparer domaine, UI, stockage et assemblage.
- Tests natifs `node:test` pour les règles métier.

## Hors périmètre

Authentification, collaboration réelle entre navigateurs, fichiers joints et cloud. Ces fonctions appartiendront à des projets ultérieurs.

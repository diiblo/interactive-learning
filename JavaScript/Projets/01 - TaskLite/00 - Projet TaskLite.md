# Projet 01 — TaskLite

> **Après le chapitre 12 · Projet guidé, puis corrigé indépendant · 6 à 10 heures**

Développer un gestionnaire de tâches **sans React, sans bibliothèque et sans backend**. Il doit fonctionner dans un navigateur moderne, depuis un serveur local.

## Compétences évaluées

- Créer et supprimer des éléments DOM, sans injection HTML.
- Valider les saisies du formulaire et annoncer clairement les erreurs.
- Gérer des tâches par identifiant stable, pas par indice filtré.
- Filtrer par état et rechercher par texte, sans supprimer les tâches masquées.
- Modifier, terminer et supprimer une tâche.
- Sauvegarder et restaurer des données fiables avec `localStorage`.
- Séparer la logique dans des modules ES simples.

## Cahier des charges

Une tâche contient `id` (entier positif), `titre` (3–80 caractères), `faite` (booléen) et `priorite` (`normale` ou `haute`).

**Fonctionnalités :** ajout, édition du titre, bascule terminée/active, suppression, recherche, filtre toutes/actives/terminées, nombre total et nombre terminé, sauvegarde automatique et messages d'état accessibles.

**Contraintes :** JavaScript pur ; HTML sémantique et CSS responsive ; `textContent` pour le texte utilisateur ; aucune API distante ; modules ES et serveur HTTP local. La donnée stockée doit être validée au chargement.

## Étapes

1. Étudier [[Projets/01 - TaskLite/01 - Plan de travail|le plan de travail]].
2. Copier le dossier `Depart/` dans ton propre espace et écrire `src/main.mjs`, `src/modele.mjs`, `src/stockage.mjs` et `src/vue.mjs`.
3. Tester au clavier et après rechargement.
4. Remplir [[Projets/01 - TaskLite/03 - Recette et evaluation|la recette]].
5. Consulter [[Projets/01 - TaskLite/02 - Corrige et architecture|le corrigé]] seulement après l'essai.

**Utilisation :** `node Ressources/Tests/serveur-local.cjs` depuis la racine du coffre ; ouvrir le dossier `Projets/01 - TaskLite/Depart/` dans le navigateur.

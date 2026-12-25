# Plan de réalisation — BookShelf

## Étape 1 — Premier affichage

Créer le projet à partir de `Depart/` et démarrer l'API locale. Faire afficher trois livres en utilisant `fetch` puis `textContent`. Distinguer chargement, absence de livre et erreur.

## Étape 2 — Création

Construire un formulaire avec titre, auteur, année et statut. Valider les valeurs avant l'envoi, puis envoyer un POST. Vérifier `201` et la présence du nouveau livre dans la liste.

## Étape 3 — Modification et suppression

Créer un mode édition (PUT), un bouton Terminer (PATCH) et une suppression confirmée (DELETE). Vérifier les retours `200`, `204` et l'erreur `404`.

## Étape 4 — Découpage

Séparer trois modules : `api.js` pour HTTP, `state.js` pour filtrage/validation, `ui.js` pour le DOM. Conserver `main.js` pour les événements et l'orchestration.

## Étape 5 — Qualité et recette

Ajouter des tests de fonctions pures, manipuler la page au clavier, tester l'API arrêtée, puis produire `dist/` avec Vite. Vérifier qu'aucune clé privée ne figure dans le client.

**Temps indicatif :** répartir sur plusieurs sessions. Ne pas consulter `Solution/` tant que les critères de chaque étape ne sont pas testés.

# Projet 02 — BookShelf

**Moment :** fin du lot 06, après les chapitres 16 à 18.

## Objectif

Développer un **catalogue de livres connecté à une API REST locale**, sans framework, en réutilisant Fetch, l'asynchronisme, les formulaires, les modules et Vite.

## Fonctionnalités obligatoires

- Lister les livres au démarrage ; annoncer chargement, liste vide et erreur réseau.
- Rechercher par titre ou auteur, trier les résultats.
- Créer un livre avec titre, auteur, année et statut.
- Modifier complètement un livre et changer seulement son statut.
- Supprimer après une confirmation utilisateur ; attendre le succès HTTP avant d'actualiser la liste.
- Afficher des messages accessibles (`role="status"`) et insérer les textes d'API avec `textContent`.
- Isoler l'accès à l'API (`api.js`), l'affichage (`ui.js`) et la logique métier (`state.js`).
- Tester au moins trois règles de filtrage/validation et construire une version Vite via `npm run build`.

## Contraintes techniques

**JavaScript vanilla** (sans React). Node.js local pour l'API, Vite pour le client. Tous les ajouts/modifications/suppressions passent par l'API. Ne stocke aucun secret dans le frontend.

**Important :** l'API de formation est en mémoire : pas de conservation après son arrêt. Le projet n'est pas prêt pour une exposition publique (aucune authentification).

## Critères de réussite

- [ ] Lire les données même après un rechargement de page (tant que le serveur tourne).
- [ ] Créer, modifier et supprimer un livre ; contrôler les statuts HTTP.
- [ ] Voir une erreur lisible quand l'API est arrêtée.
- [ ] Aucune injection HTML depuis un titre de livre.
- [ ] Rechercher et trier sans modifier les données originales.
- [ ] `npm test` et `npm run build` réussissent dans le projet client.

Commence par [[Projets/02 - BookShelf/01 - Plan de réalisation|le plan de travail]] ; consulte le corrigé uniquement après ton essai.

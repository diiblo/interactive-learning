# WorkBoard Pro — Cahier des charges

## Contexte

Une équipe utilise TeamSpace, mais souhaite voir **les tâches de tous ses projets accessibles** dans une seule vue, avec des indicateurs de progression. Elle veut pouvoir livrer l'extension avec un minimum de risques.

## Utilisateurs et permissions

- **Membre :** voit seulement ses projets et leurs tâches. Il peut modifier les tâches des projets qu'il possède dans la démo.
- **Administrateur :** voit les projets autorisés selon la politique serveur de démonstration.
- **Anonyme :** ne voit pas les pages privées ni les données de l'API.
- Une URL devinée, un bouton caché ou une modification du code client ne doit pas contourner les vérifications de l'API.

## Fonctionnalités obligatoires (MVP)

**F01 — Tableau de tâches :** une route `/workboard` accessible seulement aux utilisateurs connectés ; deux listes « À faire » et « Terminées », avec titre et projet d'origine.

**F02 — Indicateurs :** nombre de projets visibles, total des tâches, taux d'avancement global et par projet. Pour une liste vide, taux = 0 %.

**F03 — Actualisation :** bouton permettant de relancer une requête ; messages explicites pendant chargement et en cas d'échec réseau.

**F04 — Continuité métier :** créer et modifier les tâches via la page Projets existante, sans régression sur les documents et la déconnexion.

**F05 — Qualité :** fonction pure pour les taux, tests du cas vide/50 %/100 %, tests API d'autorisation, compilation et documentation des résultats.

**F06 — Livraison :** README, ADR, `.env.example` sans secret, exemple CI et plan de déploiement/rollback.

## Données et API

Le laboratoire reprend la **même API que TeamSpace** : `GET /api/projects` puis `GET /api/projects/:id/tasks`, avec cookies de session fictifs et vérification d'appartenance côté serveur. Le frontend n'a pas besoin d'une nouvelle permission « administrative ». Il ne doit pas lire les projets interdits.

Le modèle projet possède `id`, `title`, `status`; une tâche contient `id`, `title`, `done`. **Pas de suppression, date d'échéance, équipe multitenant réelle, drag-and-drop, base SQL, notifications e-mail ou facturation exigés en MVP.**

## Contraintes

- React + TypeScript + React Router + TanStack Query ; API locale existante.
- HTML accessible : titres, listes, erreurs annoncées, navigation clavier.
- Pas de vraie donnée personnelle ; comptes fictifs uniquement.
- L'exécution locale ne signifie pas que le système est prêt pour la production.

## Hors périmètre

Persistance réelle, gestion de comptes commerciaux, paiement, déploiement public sécurisé, droits configurables par entreprise.

**Critère d'acceptation principal :** un membre ne peut obtenir par l'API aucune tâche d'un projet qui ne lui appartient pas.

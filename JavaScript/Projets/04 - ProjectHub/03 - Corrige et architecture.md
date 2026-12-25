# ProjectHub — Corrigé et architecture

## Modules

- `Solution/src/db.mjs` : schéma, requêtes SQL préparées, comptes et contrôles de persistance.
- `Solution/src/server.mjs` : routes HTTP, sessions, cookies, validation et autorisation.
- `Solution/src/main.mjs` : configuration, lancement et arrêt propre.
- `Solution/public/` : interface DOM sans framework.
- `Solution/tests/` : scénario complet et tests de sécurité métier.
- `Solution/Dockerfile`, `compose.yaml`, `.github/workflows/ci.yml` : exemples de déploiement et de CI.

## Points importants

1. L’identité est établie à partir d’une session **serveur** : elle n’est jamais reçue comme `ownerId` dans un JSON client.
2. Les opérations sur des tâches retrouvent le projet parent avant de vérifier `owner_id`.
3. Les mots de passe des comptes fictifs sont hashés, mais aucun système de comptes réel n’est fourni.
4. Les sessions sont stockées en mémoire : un redémarrage déconnecte les utilisateurs.
5. `node:sqlite` peut présenter des avertissements sur les versions anciennes de Node.
6. Docker n’ajoute **pas** le HTTPS ; la recette compose demeure un exemple local, non un déploiement public prêt à l’emploi.

## Lancement

Suivre les commandes dans `Solution/README.md`. **N’ouvre la solution qu’après ta tentative.**

[[Projets/04 - ProjectHub/00 - Projet ProjectHub|Projet]] · [[Projets/04 - ProjectHub/04 - Recette|Recette]]

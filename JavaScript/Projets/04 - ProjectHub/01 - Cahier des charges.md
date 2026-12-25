# Cahier des charges — ProjectHub

## Contexte

Une petite équipe veut organiser ses projets et leurs tâches à travers un navigateur. Chaque utilisateur ne voit que ses propres projets.

## Fonctionnalités obligatoires

1. Se connecter avec un compte de démonstration dont le mot de passe est hashé côté serveur.
2. Consulter ses projets, en créer et en supprimer un avec confirmation.
3. Ouvrir un projet et consulter ses tâches.
4. Ajouter une tâche, changer son état `todo / doing / done`.
5. Persister utilisateurs, projets et tâches dans SQLite.
6. Interdire l'accès aux ressources d'un autre utilisateur, même par URL directe.
7. Valider les champs côté serveur, rendre des erreurs compréhensibles côté client.
8. Disposer de tests de logique, d’intégration HTTP, d’un démarrage local et d’un Dockerfile.

## Contraintes

- JavaScript uniquement ; pas de framework frontend obligatoire.
- Serveur HTTP construit avec le module `node:http`.
- Requêtes SQL préparées, clés étrangères et contraintes.
- Sessions temporaires aléatoires, cookies HttpOnly et protections contre les requêtes cross-origin.
- Ne jamais intégrer de secrets ou de vrais mots de passe dans Git.

## Hors périmètre

Paiement, notifications temps réel, partage inter-utilisateurs, production Internet ouverte et conformité sécurité complète.

## Critères d’acceptation

- Une session active peut créer un projet et lui ajouter une tâche.
- Un autre utilisateur reçoit HTTP 403 pour les tâches du premier.
- Une requête sans session reçoit HTTP 401.
- Un nom vide reçoit HTTP 422.
- Un redémarrage avec le même fichier SQLite conserve les données.
- `npm test` réussit avant livraison.

[[Projets/04 - ProjectHub/00 - Projet ProjectHub|Retour au projet]]

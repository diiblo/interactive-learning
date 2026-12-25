# TeamSpace — Cahier des charges

## Contexte

Une petite équipe a besoin d'un espace interne pour suivre des projets et leurs tâches, partager de petites notes, et constater les changements sans recharger manuellement le navigateur.

## Utilisateurs et périmètres

- **Visiteur** : voit l'accueil et la connexion, jamais les données métier.
- **Membre** : accède uniquement à ses projets, tâches, documents et notifications.
- **Administrateur** : accède à l'ensemble des projets de démonstration et au rapport d'administration.

Dans la solution d'entraînement : six projets pour un compte membre ; le projet 9 appartient à l'admin. Il faut prouver les droits par des requêtes directes à l'API, pas seulement en masquant les liens.

## Fonctionnalités obligatoires

| ID | Fonctionnalité | Critère observable |
|---|---|---|
| F01 | Connexion / déconnexion | Cookie de session HttpOnly, protection côté serveur |
| F02 | Liste de projets | Seulement les projets autorisés |
| F03 | Gestion des tâches | Créer, cocher et visualiser les tâches d'un projet |
| F04 | Pièces jointes texte | Envoyer, lister, télécharger `.txt` ou `.csv` (64 Ko max) |
| F05 | Temps réel | Deux onglets se synchronisent lors d'un changement |
| F06 | Tableau de bord | Indicateurs et projets filtrés de manière cohérente |
| F07 | Erreurs | HTTP 401/403/413/415, réseau indisponible, saisie invalide |
| F08 | Accessibilité de base | Labels, navigation au clavier, états d'erreur annoncés |

## Modèle de données minimal

- `User(id, displayName, role)`
- `Project(id, ownerId, title, status, effort)`
- `Task(id, projectId, title, done)`
- `File(id, projectId, originalName, bytes, createdAt, content)`
- `Session(token, userId, expires)`

En production, ces entités nécessiteraient une base de données, un stockage de fichiers et un modèle d'équipe/membres plus élaboré. L'exemple local stocke les données en mémoire.

## Contraintes de sécurité

- Toute lecture et mutation vérifie la session et le projet.
- Chaque mutation vérifie un jeton CSRF.
- Les fichiers sont limités à deux extensions **et** à 64 Ko côté serveur.
- Les notifications WebSocket ne contiennent pas de contenu privé et sont limitées au projet autorisé.
- Le code ne journalise aucun mot de passe, jeton, cookie ou contenu de pièce jointe.

## Hors périmètre

Pas de paiement, e-mail réel, service cloud, upload public, édition collaborative de texte, notifications push hors ligne, antivirus ni exploitation en production.

## Livrables attendus

Application React/TypeScript, API locale, instructions de démarrage, tests d'autorisation et scénario de deux onglets.

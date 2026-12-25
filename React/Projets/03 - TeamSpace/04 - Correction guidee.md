# TeamSpace — Correction guidée

## Architecture de référence

Le projet **`Code`** contient une solution pédagogique et exécutable après installation npm. Son point de départ est ReactLab V7.

```text
Code/
  mock-api/server.mjs         # Sessions, contrôle des projets, tâches, pièces jointes, WS
  mock-api/server.test.mjs    # Tests hérités du lot 07
  mock-api/extra.test.mjs     # Tests propres au lot 08
  src/api/client.ts           # Appels HTTP typés et téléchargements
  src/hooks/useProjectSocket.ts
  src/pages/ProjectsPage.tsx
  src/auth/                   # Sessions et routes protégées
  src/components/ErrorBoundary.tsx
```

## Pourquoi cette conception ?

1. Les **permissions** sont testées par l'API avant toute lecture de document, création de tâche ou abonnement WebSocket.
2. Une mutation HTTP modifie la vérité serveur puis envoie une **notification minimale**.
3. React reçoit le message, invalide sa requête TanStack Query et récupère les données autorisées depuis l'API.
4. Les **documents** sont répertoriés par identifiant serveur ; l'utilisateur ne peut pas choisir un chemin du système de fichiers.
5. Les erreurs de rendu disposent d'une **Error Boundary**, distincte des refus réseau traités par `try/catch`.

## Points à analyser dans le code

- `canRead(user,project)` : peut-on lire le projet ?
- `readSmallBuffer(req,FILE_LIMIT)` : limite pendant la réception, pas seulement après.
- `broadcast(projectId,event)` : notifications limitées aux sessions encore autorisées.
- `useProjectSocket` : démontage, changement de projet, perte de connexion.
- `ProjectsPage` : invalidation ciblée `['files', id]` ou `['tasks', id]`.

## Limites assumées

Ce laboratoire n'est **pas prêt pour Internet**. Les sessions, comptes, mots de passe de démonstration, fichiers et tâches sont en mémoire. Aucun antivirus, aucune vraie base SQL et aucune gestion de réplication de WebSocket ne sont fournis. Les droits d'équipe multi-utilisateurs sont simplifiés à propriétaire/administrateur.

## Refaire sans corrigé

Reconstruis l'API de tâches, puis la synchronisation WebSocket dans un projet vierge. Présente la [[Projets/03 - TeamSpace/03 - Recette et evaluation|recette]] comme preuve de fonctionnement.

# TeamSpace — Projet 03 de la formation React

**Application pédagogique locale**, prolongement de ReactLab V7. Ne pas déployer en production.

## Démarrage

Prérequis : Node.js compatible Vite 7 (20.19+ ou 22.12+), npm.

```bash
npm install
npm run api           # Terminal A, API et WebSocket sur 127.0.0.1:8787
npm run dev           # Terminal B, Vite affiche l’URL locale
npm run test:api      # Tests API Node : projet, permissions, upload, tâches
npm run build         # Vérification TypeScript et compilation Vite
```

Comptes de **démonstration uniquement** : `demo@local.test / demo1234` (membre) ; `admin@local.test / admin1234` (administrateur).

## Fonctionnalités

- Authentification à cookie `HttpOnly`, jeton CSRF local, routes et autorisations API.
- Tableau de bord du lot 07.
- Liste des projets accessible selon le rôle. Le projet 9 est réservé à l’administrateur.
- Ajout et achèvement des tâches, vérifiés côté API.
- Ajout de fichiers `.txt`/`.csv` jusqu’à 64 Ko ; stockage **en mémoire** uniquement.
- Téléchargement de fichiers vérifié pour chaque projet.
- Diffusion WebSocket uniquement aux membres autorisés du projet ; contenu des documents **non** inclus dans les notifications.

## Points techniques

La route de fichier utilise un protocole pédagogique `application/octet-stream` avec `X-File-Name` ; elle n'implémente pas multipart. La fonctionnalité WebSocket utilise `ws`, installé par npm. L'API HTTP démarre aussi sans la dépendance `ws` (exécution des tests HTTP seulement) ; pour tester le temps réel, il faut `npm install`.

Le serveur stocke comptes, sessions, documents et tâches en mémoire, sans antivirus, base de données ni durcissement complet des sessions. L'origine HTTP est volontairement limitée à localhost (5173/8787). Pour une production : HTTPS/WSS, stockage persistant, contrôle des contenus, limitation de débit, journalisation sûre, audit, sauvegardes, gestion des migrations et un vrai service de fichiers. Ne pas utiliser les comptes fournis sur Internet.

## Recette minimale

1. Le membre se connecte, ouvre « Projets », téléverse un `.txt`, ajoute une tâche.
2. Un second onglet sur le **même projet** voit la liste se rafraîchir à la réception de `file:added` / `task:changed`.
3. Le membre ne voit pas le projet 9 et obtient 403 s'il appelle `/api/projects/9/files` directement.
4. L'administrateur peut ouvrir le projet 9 et y ajouter une note.
5. Fichier vide, trop gros, extension inconnue et API arrêtée affichent une erreur.
6. La déconnexion ferme l'accès aux ressources protégées.

## Dossiers

- `mock-api/server.mjs` : session, permissions, uploads, tâches et diffusion WS.
- `src/api/client.ts` : appels HTTP typés et téléchargement.
- `src/pages/ProjectsPage.tsx` : interface projets, fichiers et tâches.
- `src/hooks/useProjectSocket.ts` : notifications WS avec fermeture.
- `src/components/ErrorBoundary.tsx` : gestion des crashs de rendu.

Cette solution privilégie la compréhension des concepts plutôt qu'une architecture backend de production.

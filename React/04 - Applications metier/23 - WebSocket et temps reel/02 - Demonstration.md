# Démonstration — une activité visible dans deux onglets

## Prérequis

Utilise `Projets/03 - TeamSpace/Code`. Les dépendances contiennent le serveur WebSocket `ws`. Dans deux terminaux, lance `npm run api` puis `npm run dev`.

## Manipulation

1. Connecte le compte membre dans deux onglets distincts.
2. Ouvre le projet 1 dans les deux onglets.
3. Observe le statut **Connecté** dans l'espace Activité.
4. Ajoute une note `planning.txt` au projet depuis l'onglet A.
5. Le serveur contrôle le droit d'écriture, conserve les octets et notifie les clients autorisés.
6. L'onglet B reçoit `file:added` et recharge la liste HTTP des documents.
7. Ouvre un projet réservé à l'administrateur en tant que membre : l'API refuse l'accès et la connexion WS ne doit pas fournir ses événements.
8. Déconnecte-toi : le socket doit être fermé ; les appels HTTP protégés doivent retourner 401.

## À inspecter

- `src/hooks/useProjectSocket.ts` : connexion, effet et fermeture.
- `src/pages/ProjectsPage.tsx` : invalidation de la requête après notification.
- `mock-api/server.mjs` : autorisation de la connexion et diffusion limitée au projet.

## Validation

- [ ] Un ajout depuis A apparaît dans B sans recharger la page.
- [ ] Aucun document privé n'est inclus dans les messages WS.
- [ ] Un membre ne peut pas écouter un projet administrateur.
- [ ] Le navigateur n'ouvre pas de connexions oubliées au changement de page.

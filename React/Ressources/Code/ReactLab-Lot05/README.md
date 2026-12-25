# ReactLab V5 — application fil rouge (lot 05)

**Objectif :** mettre en pratique TypeScript, une API REST et TanStack Query avec un projet React réellement exécutable. Tu peux modifier le code sans toucher aux applications des lots précédents.

## Prérequis

Node.js compatible avec Vite 7 (Node 20.19+ ou 22.12+), npm. Une connexion internet est nécessaire au premier `npm install`.

## Démarrage

```bash
npm install
npm run api
```

Dans **un deuxième terminal**, depuis ce même dossier :

```bash
npm run dev
```

Ouvre l'adresse que Vite affiche, généralement `http://localhost:5173`.

## Vérifications

```bash
npm run test:api    # tests Node du serveur local, sans dépendance externe
npm run build       # vérification TypeScript + build Vite (après npm install)
```

## Architecture

- `src/types.ts` : types et vérification de forme JSON.
- `src/api/projects.ts` : gestion HTTP, réponses et statuts.
- `src/hooks/useProjects.ts` : useQuery, useMutation et invalidation.
- `src/components/*` : formulaire et liste.
- `mock-api/server.mjs` : petit serveur **en mémoire**, uniquement pour les TP (non destiné à la production).
- `vite.config.ts` : proxy local `/api` vers port 4000.

**Attention :** les créations sont perdues lorsque tu redémarres `npm run api` : c'est volontaire pour simplifier les exercices. Le serveur n'a ni authentification, ni persistance, ni protections de production. Ne l'expose pas sur internet.

## Critères de recette

1. La liste initiale a trois projets.
2. Le filtre `Terminé` ne montre que le projet terminé.
3. Une création valide apparaît sans recharger la page.
4. Le PATCH met à jour le statut et les filtres.
5. Le DELETE supprime un projet après confirmation.
6. Lorsque l'API est arrêtée, une erreur de lecture ou de mutation est affichée.
7. Après redémarrage, le bouton « Réessayer / actualiser » permet de recharger.

**Sources :** documentation officielle React (TypeScript), MDN Fetch et TanStack Query v5 ; liens dans `Ressources/05 - Sources React lot 05.md`.

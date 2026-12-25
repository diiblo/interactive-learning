# WorkBoard Pro — Code de référence du Projet 04

Extension incrémentale du Projet 03 (TeamSpace) : authentification fictive, API locale, projets et documents, tâches, WebSocket, **tableau de tâches avec indicateurs**, tests métier et tests API.

## Démarrer

```bash
npm install
npm run api        # terminal 1, écoute 127.0.0.1:8787
npm run dev        # terminal 2, écoute 127.0.0.1:5173
```

Consulte `src/pages/LoginPage.tsx` et le README TeamSpace du lot 08 pour les **comptes fictifs**. Ne réutilise jamais ces comptes en production.

- `/tableau-de-bord` : indicateurs de projets autorisés ;
- `/projets` : ajout/modification de tâches et documents ;
- `/workboard` : synthèse À faire/Terminées et pourcentages ;
- `/administration` : accessible seulement au compte fictif admin.

## Vérifier

```bash
npm run test:domain
npm run test:api
npm run build
```

**La version Node, les dépendances et Docker doivent être installés localement.** Le fichier `package-lock.json` n'est pas fourni si les dépendances n'ont pas pu être résolues dans l'environnement de génération : lance `npm install`, committe le lockfile avant CI.

## Limites réelles

- Sessions, projets et tâches **en mémoire**, reset au redémarrage.
- Comptes de démonstration connus, pas adaptés à Internet.
- WebSocket et API locaux ; déploiement statique du frontend **ne déploie pas** l'API.
- Le tableau de tâches affiche l'état et renvoie vers `/projets` pour modifier, sans drag-and-drop.
- Les protections de l'API doivent être adaptées et auditées avant toute utilisation réelle.

Voir `docs/ADR-001.md` et `docs/RELEASE.md`.

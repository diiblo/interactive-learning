# TeamSpace — Recette et évaluation

## Scénarios obligatoires

- [ ] **R01** : sans session, `GET /api/projects` retourne 401.
- [ ] **R02** : membre connecté, seuls ses six projets sont visibles.
- [ ] **R03** : membre sur projet 9, l'API répond 403 ; WebSocket n'accorde pas le salon.
- [ ] **R04** : admin sur projet 9, l'API répond 200.
- [ ] **R05** : ajouter une tâche, la cocher, constater son état.
- [ ] **R06** : joindre `notes.txt`, la retrouver et la télécharger.
- [ ] **R07** : fichier `.exe` -> 415 ; fichier au-delà de 64 Ko -> 413 ; liste inchangée.
- [ ] **R08** : une mutation sans CSRF -> 403.
- [ ] **R09** : deux onglets même projet ; l'onglet B voit la tâche ou la note après une notification WS.
- [ ] **R10** : API arrêtée / socket perdu ; erreur explicite et possibilité de relancer.
- [ ] **R11** : déconnexion, puis nouvelle requête protégée -> 401.
- [ ] **R12** : les menus et les messages sont utilisables au clavier.

## Évaluation sur 100 points

| Critère | Points |
|---|---:|
| Connexion et autorisations API | 20 |
| Tâches et état cohérent | 15 |
| Fichiers et contrôle serveur | 20 |
| Notifications temps réel par projet | 15 |
| Gestion des erreurs et accessibilité | 15 |
| Organisation du code et tests | 15 |

**Validation :** 70/100 et **tous** R01, R03, R07, R08 obligatoires réussis. Les critères bloquants garantissent que le projet ne valide pas une interface visuellement correcte mais qui divulgue des données.

## Exécution

Dans `Code` : `npm install`, `npm run test:api`, `npm run api`, `npm run dev`. Pour le temps réel, `ws` doit être installé ; exécute R09 dans deux onglets du navigateur.

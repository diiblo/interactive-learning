# Projet 05 — Grille d'évaluation / 100

| Domaine | Points | Preuve attendue |
|---|---:|---|
| Besoin, MVP et parcours utilisateur | 10 | cahier des charges et démo |
| React, TypeScript, composants et état | 20 | fonctionnalités et structure du code |
| Formulaires, API, validation et données | 20 | scénarios métier et réponses d'erreur |
| Sécurité et autorisation côté serveur | 15 | test d'accès interdit, pas de secret client |
| Tests et accessibilité | 15 | tests passés + revue clavier/mobile |
| Architecture, maintenance et documentation | 10 | README, ADR, contrats |
| Livraison, version et rollback | 10 | build, recette et plan d'exploitation |
| **Total** | **100** | |

## Règles de validation

- **85–100 :** autonomie forte ; application prête à être revue pour une mise en production encadrée.
- **70–84 :** bon acquis, quelques points à renforcer.
- **55–69 :** fonctionnalités présentes mais qualité ou architecture insuffisantes.
- **Moins de 55 :** reprendre le MVP et les tests essentiels.

**Conditions éliminatoires pour une validation « professionnelle » :** présence d'un secret réel dans le client, absence de vérification des droits pour des données privées, impossibilité de lancer le projet à partir du README, ou résultats de tests annoncés sans les avoir exécutés.

## Recette à remplir

| Cas | Attendu | Observé | OK/KO/non testé |
|---|---|---|---|
| Création d'un objet valide | enregistré | | |
| Soumission invalide | rejet côté client et serveur | | |
| Modification | reflétée après rafraîchissement | | |
| Suppression | confirmation puis disparition | | |
| Accès interdit | refus côté API | | |
| API indisponible | message et reprise | | |
| Navigation clavier | possible sans souris | | |
| Build de production | réussi | | |

**Ne remplis pas « OK » sans preuve.**

# WorkBoard Pro — Recette et évaluation

## Scénarios d'acceptation

| ID | Scénario | Résultat attendu |
|---|---|---|
| R01 | Anonyme visite `/workboard` | redirection vers la connexion |
| R02 | Membre se connecte | voit uniquement ses projets |
| R03 | Membre demande les tâches d'un projet interdit directement à l'API | HTTP 403 |
| R04 | Liste sans tâche | affiche 0 % et état vide |
| R05 | Deux tâches, une terminée | 50 % |
| R06 | Modification d'une tâche via Projets puis actualisation WorkBoard | nouvel état affiché |
| R07 | API arrêtée | erreur lisible, bouton de reprise |
| R08 | Déconnexion | page protégée et cache ne révèlent plus les données |
| R09 | Navigation au clavier | focus visible et ordre cohérent |
| R10 | Build + tests | erreurs bloquantes visibles |

## Barème / 100

| Axe | Points |
|---|---:|
| Fonctions métier et indicateurs | 30 |
| Autorisations et gestion des erreurs | 25 |
| Architecture et qualité du code | 15 |
| Tests et non-régression | 20 |
| Documentation et livraison | 10 |

**Validation recommandée : 75/100 minimum et tous les tests d'autorisation réussis.**

## Journal de tests (à remplir)

| Commande/scénario | Date | Statut | Observations |
|---|---|---|---|
| `npm run test:domain` | | non exécuté | |
| `npm run test:api` | | non exécuté | |
| `npm run build` | | non exécuté | |
| R03 — contrôle d'appartenance API | | non exécuté | |
| R09 — clavier | | non exécuté | |

**Limite du corrigé :** données, sessions et comptes en mémoire ; ce projet est destiné à l'apprentissage local.

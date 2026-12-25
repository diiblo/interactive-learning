---
type: projet
parcours: blazor
lot: 10
tags: [blazor, projet, lot-10]
---


# TeamDesk — Recette et grille d'évaluation

## Jeux de données

Créer trois utilisateurs de test distincts **Alice**, **Bob** et **Claire**. Alice possède projet A ; Bob est Contributeur de A ; Claire ne possède aucune adhésion à A. Puis Alice crée projet B où Bob est Lecteur. Chaque scénario doit être testé en vraie session ou via une requête de test authentifiée avec le compte indiqué.

## Scénarios de recette

| ID | Scénario | Attendu |
|---|---|---|
| R01 | Alice crée A | Alice apparaît comme Responsable |
| R02 | Bob ouvre A après adhésion | Il voit A et les tâches autorisées |
| R03 | Claire devine `/projects/<id-A>` | Aucun contenu de A |
| R04 | Bob change l’état d'une tâche de A | Autorisé + journal d’activité |
| R05 | Bob tente de créer une tâche de B en rôle Lecteur | Refus côté service |
| R06 | Bob tente d’ajouter Claire comme Responsable de A | Refus |
| R07 | Alice affecte une tâche à Claire non membre | Rejet |
| R08 | Formulaire titre vide | Message textuel clair |
| R09 | Pages 0 et 1 de liste de tâches | Pas de doublons, ordre stable |
| R10 | Tableau de bord Claire | Zéro tâche du projet A |
| R11 | Retour après erreur SQL contrôlée | Erreur traitée, pas de chaîne révélée |
| R12 | Navigation au clavier | Parcours complet sans souris |
| R13 | Publish de la release candidate | Page d’accueil, login, santé et activité vérifiés |
| R14 | Déploiement de version précédente de test | Rollback documenté avec base compatible |

**À remplir après essai :** pour chacun, date, compte utilisé, version de l'application, OK/KO/non testé, preuve et numéro d'incident. Une ligne « non testé » n’est pas un échec dissimulé.

## Barème sur 100

| Compétence | Points |
|---|---:|
| Modèle et règles métier | 20 |
| Sécurité : identité, adhésion, rôles et isolation | 25 |
| Interface, validations et accessibilité | 15 |
| Qualité du service et accès EF Core | 15 |
| Tests automatisés + recette reproductible | 15 |
| Documentation + publication + retour arrière | 10 |
| **Total** | **100** |

**Critères bloquants pour une livraison :** fuite d'une donnée d'autrui, possibilité d'auto-attribution de droits, secret publié, ou migration destructrice lancée sans procédure. Un bon total ne compense pas un tel défaut.

## Livrable minimum

Dépôt Git, instructions `dotnet restore/build/test/run`, migrations de test, README, ADR, `.github/workflows/ci.yml`, journal de recette, capture ou logs de l'application, configuration sans secrets et limites connues.

**Ensuite :** [[80 - Projets/Projet 05 - Application autonome/00 - Mission|Projet 05 autonome]].

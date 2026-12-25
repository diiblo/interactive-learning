---
type: projet
parcours: blazor
lot: 10
tags: [blazor, projet, lot-10]
---


# TeamDesk — Cahier des charges

## Utilisateurs et droits

| Action | Non connecté | Lecteur | Contributeur | Responsable du projet |
|---|---|---|---|---|
| Afficher un projet auquel il appartient | Non | Oui | Oui | Oui |
| Lister/chercher ses tâches | Non | Oui | Oui | Oui |
| Créer une tâche | Non | Non | Oui | Oui |
| Changer l'état d'une tâche | Non | Non | Oui | Oui |
| Affecter un membre à une tâche | Non | Non | Non | Oui |
| Ajouter/retirer un membre | Non | Non | Non | Oui |
| Modifier/supprimer le projet | Non | Non | Non | Oui |

**Important :** ces rôles sont **des rôles par projet**, stockés dans `ProjectMembership`. Ils ne remplacent pas les rôles globaux ASP.NET Identity. Un responsable de A ne devient pas responsable de B.

## Exigences fonctionnelles vérifiables

| ID | Exigence | Critère de réception |
|---|---|---|
| F01 | S'inscrire et se connecter | Une page privée refuse le visiteur anonyme |
| F02 | Créer un projet | Le créateur devient responsable après sauvegarde |
| F03 | Adhérer à un projet | Les membres ne sont ajoutés que par un responsable |
| F04 | Gérer les tâches | CRUD avec validation et messages compréhensibles |
| F05 | Gérer les états | Les transitions sont définies et historisées |
| F06 | Voir le dashboard | Les compteurs portent exclusivement sur les projets accessibles |
| F07 | Chercher / trier / paginer | Requête EF paginée, ordre stable, taille bornée |
| F08 | Consulter l'activité | Afficher auteur, action, cible et date UTC |
| F09 | Déployer | Package Release, santé, logs, variables, procédure de rollback |

## Règles métier

- Nom de projet obligatoire, 3 à 120 caractères ; titre de tâche obligatoire, 3 à 160 caractères.
- Une tâche est rattachée à **un** projet ; son utilisateur affecté doit être membre du projet.
- Un utilisateur ne voit ni les noms ni les statistiques d'un projet auquel il n'appartient pas.
- Une modification enregistre `ActorUserId`, action, horodatage UTC et ID de la ressource.
- Le dernier responsable ne peut pas être retiré sans transmettre sa responsabilité.
- Les suppressions de projet demandent une confirmation et une stratégie explicite pour les données liées.

## Contraintes non fonctionnelles

- Cookies Identity sécurisés, contrôle des accès côté serveur, validations serveur ; aucune clé dans `.Client` ou `wwwroot`.
- Page utilisable au clavier, formulaires étiquetés, erreurs textuelles, contrastes vérifiés.
- Requêtes listant des éléments volumineux exécutées côté base avec pagination/filtre.
- Tests automatisés des règles et de l'isolation ; livrable reproductible par un tiers.

## Cas négatifs à traiter

1. Claire remplace l'ID d'un projet accessible par celui d'Alice → réponse de refus, pas de données.
2. Bob tente de s'ajouter lui-même comme responsable via une requête forgée → rejet.
3. Affectation à un utilisateur extérieur au projet → rejet.
4. Titre vide, rôle inconnu, taille de page excessive → messages/erreurs adaptés.
5. Une page authentifiée peut se pré-rendre : pas d'opération métier avec effet de bord dans `OnInitializedAsync`.

**Livrable :** code + migrations + README + 5 scénarios positifs et 5 scénarios négatifs réels + documentation de déploiement.

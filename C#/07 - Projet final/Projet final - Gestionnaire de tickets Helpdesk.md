---
title: "Projet final — Gestionnaire de tickets Helpdesk"
type: final
parcours: csharp-applications-v1
ordre: 99
debloque_apres: 32
obligatoire: true
tags: [csharp, projet-final]
---
# Projet final — Gestionnaire de tickets Helpdesk

**Accessible après :** [[Chapitre 32 - Découvrir les nouveautés du langage version 14]]. **Durée indicative :** plusieurs séances. Réutilise et améliore les jalons Helpdesk ; ce n'est pas un projet à commencer au chapitre 22.

## Besoin métier

Un petit service informatique souhaite enregistrer les demandes, retrouver un ticket, le clore et consulter une liste filtrable. Les données doivent survivre au redémarrage ; le programme doit guider l'utilisateur lorsque la base n'est pas disponible.

## Livrables obligatoires

1. **Bibliothèque métier** : classe `Ticket` avec `Id`, `Sujet`, `EstClos` et règle de validation du sujet ; tests sans interface.
2. **Accès aux données** : dépôt SQL Server utilisant `Microsoft.Data.SqlClient` et des commandes paramétrées ; la base est `LBD_Helpdesk`, isolée de toute base de production.
3. **Interface Windows Forms** : grille de tickets, boîte de dialogue de création, bouton de clôture et message clair pour les échecs réseau/SQL.
4. **Configuration** : chaîne de connexion lue depuis `HELPDESK_SQL_CONNECTION`, sans mot de passe dans les sources.
5. **Robustesse** : aucun ajout de ticket à sujet blanc ; aucun `UPDATE` sans filtre par identifiant ; pas de dédoublement visuel après rafraîchissement.
6. **Tests** : au moins six scénarios vérifiables, dont deux limites et un échec SQL.
7. **Livraison** : publication Windows avec mode d'emploi, version .NET et procédure de création de base.

## Recette à compléter

| Scénario | Attendu |
|---|---|
| Ouverture après initialisation | Tickets d'amorce visibles dans la grille |
| Création d’un ticket correct | Nouvelle ligne avec identifiant attribué par SQL Server |
| Saisie d'un sujet composé d'espaces | Refus sans insertion |
| Annulation dans la boîte de dialogue | Aucune insertion |
| Clôture d'un ticket sélectionné | Ticket concerné clos ; autres tickets inchangés |
| Base inaccessible | Message d'erreur exploitable, application encore fermable |
| Double rafraîchissement | Pas de doublons dans la grille |
| Redémarrage | Les changements SQL sont toujours présents |

## Contraintes et guide

- Utilise les notions déjà enseignées dans les chapitres 01 à 32. Les fonctionnalités facultatives de C# 14 ne sont pas obligatoires.
- Les exemples de démonstration sont des points de départ ; **la connexion réelle entre grille et dépôt doit être développée par l'apprenant**. Une interface en mémoire seule ne remplit pas le contrat de ce projet final.
- N'ajoute pas directement de SQL dans les gestionnaires `Click` ; fais appel au dépôt.
- Tu peux conserver le JSON comme export de secours, mais la base SQL Server reste la source principale de vérité.

> [!tip]- Découpage recommandé
> Commence par le modèle et les tests ; vérifie le dépôt par une console ; ajoute ensuite WinForms, la configuration et enfin la publication. Teste chaque intégration avant la suivante.

## Valider le projet

- [ ] Mon projet passe la recette et peut être installé sur un poste Windows compatible. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]

---
type: projet
parcours: blazor
lot: 10
tags: [blazor, projet, lot-10]
---


# Projet 04 — TeamDesk : intranet de projets et de tâches

**Niveau :** synthèse encadrée des chapitres 01 à 30. **Mode :** Learning by Doing. **Stack :** .NET 10, Blazor Web App Interactive Server, Identity, EF Core, base relationnelle, bUnit, GitHub Actions. Tu peux utiliser SQL Server (chapitre 17) ou une base SQLite locale pour le laboratoire ; ne mélange pas les deux sans adapter migrations et provider.

## Mission

Développer une application web où une équipe suit les projets, les tâches, leurs responsables et l'activité. L'objectif n'est pas une maquette qui semble fonctionnelle : un utilisateur connecté doit pouvoir créer un projet, inviter un membre de façon contrôlée, ajouter des tâches, changer leur état et voir seulement les données des projets auxquels il appartient.

## Parcours utilisateur à réussir

1. Alice crée un compte puis se connecte.
2. Alice crée « Site vitrine » et devient **responsable** de ce projet.
3. Alice autorise Bob à participer ; Bob voit le projet après authentification, Claire ne le voit pas.
4. Alice crée deux tâches ; Bob est affecté à l'une d'elles.
5. Bob met à jour une tâche si son rôle de projet le permet ; l'historique mentionne son action.
6. Un tableau de bord résume **uniquement** les projets visibles de l'utilisateur courant.
7. Un utilisateur n'appartenant pas au projet ne peut pas lire/modifier ses données, même en devinant l'URL ou un identifiant.

## Périmètre de la V1

- Authentification, déconnexion et protection des pages via le modèle Identity.
- Projets : création, renommage contrôlé, liste personnelle.
- Membres : ajout par un responsable via une identité existante, rôle **Responsable / Contributeur / Lecteur**.
- Tâches : titre, description, responsable, échéance facultative et états `À faire / En cours / Terminée`.
- Dashboard : nombre de projets, tâches en cours et terminées, activité récente.
- Activité : trace des changements de statut et des affectations.
- Recherche, tri et pagination serveur, validation des formulaires.
- Tests métier, test bUnit et recette sécurité inter-comptes.

**Hors V1 :** notifications externes, chat, multi-organisation, stockage de documents, workflow configurable, IA, autorisations globales auto-attribuées. Ne gonfle pas le projet.

## Ordre de réalisation

[[80 - Projets/Projet 04 - TeamDesk/01 - Cahier des charges|Spécification]] → [[80 - Projets/Projet 04 - TeamDesk/02 - Architecture et donnees|Architecture]] → [[80 - Projets/Projet 04 - TeamDesk/03 - Parcours de realisation|Étapes de construction]] → [[80 - Projets/Projet 04 - TeamDesk/04 - Corrige et choix techniques|Corrigé raisonné]] → [[80 - Projets/Projet 04 - TeamDesk/05 - Recette et evaluation|Recette]].

**Règle :** ne lis le corrigé qu'après un premier essai. Les extraits du dossier `90 - Ressources/Fichiers-exemples/Lot-10/TeamDesk` sont des **fichiers d'intégration**, pas une solution complète compilée.

[[01 - Tableau de bord|Suivi du parcours]] · [[05 - Architecture et production/Chapitre 30 - Architecture qualite et CI-CD/00 - Cours|Chapitre 30]]

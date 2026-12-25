---
title: "Références et prérequis du lot 28-30"
formation: SSIS
suivi_parcours: ssis-v3
type: references
tags: [ssis, references]
---


# Références et prérequis — Lot 28–30

## Préparation

- Avoir travaillé [[Chapitre 25 - Rendre les ETL fiables et relançables]], [[Chapitre 26 - Alimenter un entrepôt décisionnel]], [[Chapitre 27 - Gérer l’évolution des dimensions]].
- Disposer d'une **instance de laboratoire** SQL Server avec `SSIS_Lab`, de Visual Studio + extension SSDT/SSIS compatible et de SSMS. Le catalogue SSISDB, SQL Server Agent et les rôles associés nécessitent une installation/édition/autorisation adaptée.
- Les dossiers Windows cités sont des **exemples de labo** : adapte les chemins sur **l'ordinateur qui exécute SSIS**.
- Les scripts DDL du présent lot agissent seulement sur `DW28_`, la vue `DW30_` et les objets de recette `DW30_`; consulte tout script avant de l'exécuter. Les SQL `00_`, `03_`, `05_`, `07_`, `08_`, `10_` sont en lecture seule dans leurs contextes déclarés ; `02_28_reset_benchmark.sql` efface uniquement la table `DW28_BenchLignes`.

## Documentation primaire Microsoft

- [Fonctionnalités de performances de flux de données](https://learn.microsoft.com/fr-fr/sql/integration-services/data-flow/data-flow-performance-features?view=sql-server-ver17).
- [Contrôle d'accès aux données sensibles d'un package](https://learn.microsoft.com/en-us/sql/integration-services/security/access-control-for-sensitive-data-in-packages?view=sql-server-ver17).
- [Rôles Integration Services](https://learn.microsoft.com/fr-fr/sql/integration-services/security/integration-services-roles-ssis-service?view=sql-server-ver17).
- [Paramètres des projets et packages](https://learn.microsoft.com/en-us/sql/integration-services/integration-services-ssis-package-and-project-parameters?view=sql-server-ver17).
- [Déploiement des projets et packages](https://learn.microsoft.com/sql/integration-services/packages/deploy-integration-services-ssis-projects-and-packages).
- [Vues du catalogue SSISDB](https://learn.microsoft.com/fr-fr/sql/integration-services/system-views/views-integration-services-catalog?view=sql-server-ver17).

## Origine des données pédagogiques

- Le mini-entrepôt `DW26` et la dimension SCD `DW27` proviennent des **lots précédents du cours**, pas des deux PDF joints (qui traitent de SQL/MySQL et de programmation événementielle, et ne définissent pas le scénario de SSIS).
- Les références Microsoft servent à contrôler les propriétés spécifiques de SSIS. Les chemins, jeux de données, noms de tables et tests constituent un **laboratoire pédagogique**, pas une documentation d'une infrastructure réelle.
- Aucune opération de déploiement SSIS/SSISDB, de mesure de performance ni de test de sécurité n'est exécutée par cette archive.

## Fin de la formation

Le [[Projet 05 - Alimentation d'un Data Warehouse]] valide la maîtrise technique globale seulement **après manipulation et preuve**. Pour les chapitres antérieurs, utilise l'archive cumulative 04–30 ou les lots concernés. Les chapitres 01–03 ne sont pas fournis dans la cumulative 04–30.

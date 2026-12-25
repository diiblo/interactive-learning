---
title: "Références et prérequis du lot 22-24"
formation: SSIS
suivi_parcours: ssis-v3
type: reference
tags: [ssis, reference]
---


# Références et prérequis — lot 22–24

## Prérequis réels

- [[Chapitre 15 - Paramétrer les projets et les packages]] : paramètres de projet/package.
- [[Chapitre 19 - Exécuter des opérations avancées]] et [[Projet 03 - Import automatisé multi-fichiers]] : package chargeant `taux_lot_A/B/C.csv` et journalisant le volume ; on doit pouvoir le relancer sans doubler les données.
- [[Chapitre 20 - Surveiller les événements et les erreurs]] : analyse d'échec.
- [[Chapitre 21 - Déployer un projet dans SSISDB]] : projet `SSIS_Cursus` présent sous `SSISDB/SSIS_Formation`.

**Outils :** SQL Server **sur Windows** avec Integration Services et SSISDB, SSMS, Visual Studio/SSDT, et **SQL Server Agent** pour le chapitre 23 (non disponible dans SQL Server Express). Des droits sur l'instance et le système de fichiers sont nécessaires ; ne travaille pas sur une instance de production.

## Sources Microsoft pour les manipulations SSIS

- [Déployer des projets SSIS et créer les environnements serveur](https://learn.microsoft.com/sql/integration-services/packages/deploy-integration-services-ssis-projects-and-packages)
- [Paramètres projet/package et valeurs à l'exécution](https://learn.microsoft.com/en-us/sql/integration-services/integration-services-ssis-package-and-project-parameters)
- [SQL Server Agent — sécurité, proxies et étapes](https://learn.microsoft.com/en-us/ssms/agent/manage-job-steps)
- [Créer et planifier un job](https://learn.microsoft.com/en-us/ssms/agent/schedule-a-job)
- [Vue catalog.executions et états](https://learn.microsoft.com/en-us/sql/integration-services/system-views/catalog-executions-ssisdb-database)
- [Vue catalog.executable_statistics](https://learn.microsoft.com/en-us/sql/integration-services/system-views/catalog-executable-statistics)
- [Rétention du catalogue et propriétés](https://learn.microsoft.com/en-us/sql/integration-services/system-views/catalog-catalog-properties-ssisdb-database)
- [Catalogue SSIS (FR)](https://learn.microsoft.com/fr-fr/sql/integration-services/catalog/ssis-catalog)

## Autres PDF de la bibliothèque

Les deux PDF fournis (`Learn SQL in One Day and Learn It Well` et `Programmation-evenementielle.pdf`) concernent respectivement MySQL et VB .NET : ils servent au mieux de **contexte pédagogique général**. Ils ne décrivent **pas** les environnements SSISDB, SQL Server Agent ou l'exploitation SSIS des chapitres 22–24 ; ces manipulations reposent sur Microsoft Learn et la continuité des ZIP précédents.

## Vérifiable dans ce lot / non vérifiable ici

Vérifiable : présence des fichiers Markdown, graphes de liens internes, structure des CSV, nombres 7+8+6, absence d'instructions d'écriture dans les scripts de diagnostic. **Non testé ici :** création des environnements, droits SQL, exécution `.dtsx`, emploi de SQL Agent, arrivée des lignes en base, succès SSISDB. Les captures et traces doivent venir de ton environnement.

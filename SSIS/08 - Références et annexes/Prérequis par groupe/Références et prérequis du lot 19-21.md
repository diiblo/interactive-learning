---
title: "Références et prérequis du lot 19-21"
formation: SSIS
suivi_parcours: ssis-v3
type: reference
tags: [ssis, reference]
---

# Références et prérequis — Lot 19–21

## Prérequis du parcours

- [[Chapitre 15 - Paramétrer les projets et les packages]] : paramètres et expressions.
- [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]] : `Success`/`Failure`.
- [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]] : chemins complets et compteur.
- [[Chapitre 18 - Organiser les traitements avec des conteneurs]] : structure, vérification et audit.

Les liens vers les chapitres antérieurs fonctionnent **lorsque leurs lots sont dans le même vault**. Le présent lot contient la copie autonome des CSV A/B/C mais **pas** les cours 01–18.

## Documentation officielle Microsoft

- [Script Task — documentation](https://learn.microsoft.com/en-us/sql/integration-services/control-flow/script-task-editor-general-page)
- [Variables dans Script Task](https://learn.microsoft.com/fr-fr/sql/integration-services/extending-packages-scripting/task/using-variables-in-the-script-task)
- [Déployer projets et packages SSIS](https://learn.microsoft.com/fr-fr/sql/integration-services/packages/deploy-integration-services-ssis-projects-and-packages)
- [Rapports de dépannage des exécutions](https://learn.microsoft.com/en-us/sql/integration-services/troubleshooting/troubleshooting-reports-for-package-execution)
- [Catalogue SSIS](https://learn.microsoft.com/fr-fr/sql/integration-services/catalog/ssis-catalog)
- [Vue SSISDB.catalog.executions](https://learn.microsoft.com/en-us/sql/integration-services/system-views/catalog-executions-ssisdb-database)

## Portée des sources remises dans ce projet

Les supports `Learn SQL in One Day and Learn It Well` (MySQL) et `Programmation-evenementielle.pdf` (VB .NET) constituent du **contexte pédagogique général**. Ils ne documentent **pas** les manipulations SSIS 19–21. Pour les procédures SSIS, ce lot s'appuie sur la documentation Microsoft ci-dessus et sur les conventions vérifiées des archives précédentes.

## Versions et incertitudes

Les noms d'onglets peuvent varier selon la version de Visual Studio/SSDT, SQL Server et SSMS. Les paquets sont à concevoir dans un **projet Integration Services** compatible avec l'instance utilisée. Les scripts T-SQL ciblent SQL Server avec `THROW`, `DATE`, `DECIMAL` et `DATETIME2` ; ils sont destinés à une **base laboratoire**.

**Ce qui est contrôlé ici :** fichiers CSV et nombres de lignes, présence et forme des scripts et des liens. **Ce qui n'est pas exécuté ici :** `.dtsx`, `.ispac`, SSISDB, C# dans VSTA ni SQL Server sur ton poste.

---
title: "Références et prérequis du lot 25-27"
formation: SSIS
suivi_parcours: ssis-v3
type: reference
tags: [ssis, reference]
---

# Références et prérequis — lot 25–27

## À avoir terminé

- [[Projet 03 - Import automatisé multi-fichiers]] et [[Chapitre 19 - Exécuter des opérations avancées]] : import A/B/C en laboratoire, copies et journaux.
- [[Chapitre 20 - Surveiller les événements et les erreurs]], [[Chapitre 21 - Déployer un projet dans SSISDB]], [[Chapitre 22 - Configurer les environnements SSISDB]], [[Chapitre 23 - Planifier les packages avec SQL Server Agent]] et [[Chapitre 24 - Exploiter et surveiller les exécutions]].
- SQL Server (Windows pour l'exécution SSIS), Visual Studio avec l'extension SSIS Projects/SSDT, SSMS, une base de test `SSIS_Lab` et les droits de création sur **cette base uniquement**. SQL Server Agent n'est pas indispensable pour les exercices locaux de DW.
- Les trois CSV de taux de change A/B/C, **copiés** du lot précédent ; SQL Server doit avoir effectivement reçu les 21 lignes du Projet 03 avant les TP 26/27.

## Sources Microsoft spécialisées SSIS

- [Restart Packages by Using Checkpoints](https://learn.microsoft.com/en-us/sql/integration-services/packages/restart-packages-by-using-checkpoints)
- [Set Package Properties](https://learn.microsoft.com/en-us/sql/integration-services/set-package-properties)
- [Integration Services Containers](https://learn.microsoft.com/en-us/sql/integration-services/control-flow/integration-services-containers)
- [Slowly Changing Dimension Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/slowly-changing-dimension-transformation)
- [Data Flow Performance Features](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/data-flow-performance-features)
- [SQL Server Integration Services Catalog](https://learn.microsoft.com/en-us/sql/integration-services/catalog/ssis-catalog)

## Portée des autres sources fournies

Les PDF *Learn SQL in One Day and Learn It Well* (MySQL) et *Programmation événementielle* (VB .NET) donnent des repères pédagogiques et relationnels. Ils ne constituent **pas** une documentation technique de SSIS, d'historisation Type 2 ni de SSISDB. Ces leçons s'appuient sur le projet fil rouge des lots précédents et sur la documentation Microsoft ci-dessus.

## Limites techniques explicites

- Les scripts SQL fournis visent exclusivement `SSIS_Lab` sauf l'exploration **en lecture seule** de la structure de `AdventureWorksDW2025`.
- Les procédures de labo ne traitent pas la concurrence multi-exécutions ni les corrections historiques rétroactives complexes.
- `7/8/6`, `21 faits`, `6 devises`, `8 dates`, `3 canaux`, `7 versions SCD` sont des **attendus** après chargement du jeu canonique et application de la modification fictive, pas des preuves d'exécution réelle.
- Un checkpoint SSIS ne remplace ni une transaction SQL, ni une règle d'idempotence métier.

---
title: "Références et prérequis du lot 10-12"
formation: SSIS
suivi_parcours: ssis-v3
type: references
tags: [ssis, sources, pre-requis]
---

# Références et prérequis du lot 10–12

## Références techniques officielles

- [Microsoft Learn — Lookup Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/lookup-transformation) : cache, égalité, comportement No Match, Match Output.
- [Microsoft Learn — Merge Join Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/merge-join-transformation) : exigences de tri et types des colonnes, Full / Left / Inner.
- [Microsoft Learn — Merge Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/merge-transformation) : distinguer Merge et Union All.
- [Microsoft Learn — Aggregate Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/aggregate-transformation) : Group By, Count et autres agrégats.
- [Microsoft Learn — Sort Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/sort-transformation) : ordonner les flux.
- [Microsoft Learn — Row Count Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/row-count-transformation) : variable renseignée après passage de la dernière ligne.
- [Microsoft Learn — Create a simple ETL package](https://learn.microsoft.com/en-us/sql/integration-services/ssis-how-to-create-an-etl-package) : fil conducteur de la formation.
- [Wise Owl — SSIS Basics](https://www.wiseowl.co.uk/integration-services/videos/ssis-basics/) : démonstrations et révision dans Visual Studio.

## Sources pédagogiques et provenance

Les exercices s'appuient sur les **résultats du chapitre 09** dans `SSIS_Lab` et sur des données fictives **créées pour ce cours** (codes de devise, relevés de contrôle, ligne 99, écart de ligne 3). Ces valeurs ne sont **pas** des données financières réelles. Le fichier `AdventureWorksDW2025.bak` et les exemples Microsoft « Creating a Simple ETL Package » / « Deploying Packages » sont des supports du parcours, mais **ne sont pas nécessaires pour modifier les bases de démonstration du lot**. Il n'est pas demandé de modifier AdventureWorks.

Les deux PDF annexes du projet (SQL/MySQL et VB.NET) n'expliquent pas Lookup / Merge Join / Aggregate de SSIS ; ces concepts sont fondés sur la documentation Microsoft citée, pas sur les PDF.

## Environnement indispensable

- Windows avec Visual Studio et l'extension **SQL Server Integration Services Projects (SSDT)**.
- SQL Server et SSMS sur une **instance de laboratoire** ; base `SSIS_Lab` créée au lot 04–06.
- Tables CH09 remplies par exécution du package CH09 avec le CSV **de base 12 lignes** : 3 WEB, 4 autres.
- Jeu `taux_change_07_09.csv` du lot 07–09, `controle_taux_11.csv` de ce lot.
- Si les tables CH09 ne contiennent pas le bon état, arrêter et les reconstituer depuis les packages des chapitres 07–09.

## Limitations de la livraison

- **Pas de `.dtsx` préconstruit** : leur réalisation fait partie de l'apprentissage.
- Les résultats chiffrés sont établis à partir des jeux d'exercices et des scripts ; aucune exécution SSIS ni aucune connexion à une instance SQL Server de l'utilisateur n'a été réalisée.
- Les libellés d'options SSDT peuvent varier avec la version, sans changer les invariants techniques.

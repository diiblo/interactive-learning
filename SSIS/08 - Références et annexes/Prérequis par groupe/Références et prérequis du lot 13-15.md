---
title: "Références et prérequis 13-15"
formation: SSIS
suivi_parcours: ssis-v3
type: references
tags: [ssis, references]
---

# Références et prérequis — 13 à 15

## Documentation SSIS (Microsoft Learn)

- [Error Handling in Data](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/error-handling-in-data) — codes, lineage des colonnes d'erreur et diagnostic.
- [Debugging Data Flow](https://learn.microsoft.com/en-us/sql/integration-services/troubleshooting/debugging-data-flow) — configurer Error Output et Data Viewer.
- [Integration Services (SSIS) Variables](https://learn.microsoft.com/en-us/sql/integration-services/integration-services-ssis-variables) — types, portée et expression.
- [Variables Window](https://learn.microsoft.com/en-us/sql/integration-services/variables-window) — création, scopes et fenêtres SSDT.
- [Integration Services (SSIS) Package and Project Parameters](https://learn.microsoft.com/en-us/sql/integration-services/integration-services-ssis-package-and-project-parameters) — paramètres à l'exécution et leurs deux portées.
- [Row Count Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/row-count-transformation) — compteur alimentant une variable.
- [Execute SQL Task](https://learn.microsoft.com/en-us/sql/integration-services/control-flow/execute-sql-task) — paramétrage OLE DB et exécution après succès.
- [Microsoft — Create a simple ETL package](https://learn.microsoft.com/en-us/sql/integration-services/ssis-how-to-create-an-etl-package) — fil rouge de création.

**Ressources du parcours :** supports Microsoft « Creating a Simple ETL Package », « Deploying Packages » et démonstrations Wise Owl SSIS Basics ; ces trois chapitres sont alignés sur leur progression pratique. `AdventureWorksDW2025` est la base de référence globale de la formation ; **aucune table de cette base ne doit être modifiée ici**. La base modifiée est uniquement `SSIS_Lab`.

Les deux PDF annexes (SQL avec MySQL ; programmation événementielle VB.NET) expliquent des concepts généraux de bases de données et de programmation, **pas** la configuration SSIS Error Output / Variables / Project.params. Les indications SSIS proviennent de la documentation Microsoft et d'exercices originaux.

## Préparer son poste

- Visual Studio sous Windows, extension **SQL Server Integration Services Projects**, et SQL Server + SSMS.
- `SSIS_Lab` créée dans le lot 04–06.
- CH09 construit et exécuté avec `taux_change_07_09.csv` **base** → 7 valides + 3 métier + 2 techniques.
- CH10 construit et exécuté avec `RefDevise` de **5 codes**, JPY absent → 1 No Match.
- Les fichiers du lot 13–15 sont synthétiques, destinés exclusivement au laboratoire.

## Convention de sûreté

Avant une purge, vérifier **instance, base et identifiant de lot**. Ne pas connecter par erreur au catalogue métier / AdventureWorks. Le chemin d'exemple `C:\SSIS-Lab` est local à l'apprenant : adapte-le si nécessaire.

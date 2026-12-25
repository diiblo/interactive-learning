# Références et prérequis — SSIS, chapitres 04 à 06

## Documentation Microsoft

1. [Tutoriel SSIS : création d’un package ETL](https://learn.microsoft.com/en-us/sql/integration-services/ssis-how-to-create-an-etl-package?view=sql-server-ver17) — prérequis, AdventureWorksDW2025, archive « Creating a Simple ETL Package.zip ».
2. [Leçon 1 : projet et package de base](https://learn.microsoft.com/en-us/sql/integration-services/lesson-1-create-a-project-and-basic-package-with-ssis?view=sql-server-ver17) — fichier `SampleCurrencyData.txt` et scénario monétaire.
3. [Gestionnaire de connexion de fichier plat](https://learn.microsoft.com/en-us/sql/integration-services/connection-manager/flat-file-connection-manager?view=sql-server-ver17) — délimiteurs, encodage, en-têtes, types.
4. [Charger avec une destination OLE DB](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/load-data-by-using-the-ole-db-destination?view=sql-server-ver17) — source, destination, mappage.
5. [Tâche Execute SQL](https://learn.microsoft.com/en-us/sql/integration-services/control-flow/execute-sql-task?view=sql-server-ver17) — préparer une table, requête et connexions.
6. [Contraintes de précédence](https://learn.microsoft.com/en-us/sql/integration-services/control-flow/precedence-constraints?view=sql-server-ver17) — Success, Failure, Completion.
7. [Outils de diagnostic d’exécution](https://learn.microsoft.com/en-us/sql/integration-services/troubleshooting/troubleshooting-tools-for-package-execution?view=sql-server-ver17) — Progress, Data Viewer, journaux, points d’arrêt.

## Complément pédagogique

- [Wise Owl — SSIS Basics](https://www.wiseowl.co.uk/integration-services/videos/ssis-basics/) et [Basic Tasks](https://www.wiseowl.co.uk/integration-services/videos/ssis-basics/basic-tasks/) : démonstrations de flux de données, import de fichiers, exécution et affichage des données.

## Données officielles

- [AdventureWorks — exemples Microsoft](https://github.com/microsoft/sql-server-samples/tree/master/samples/databases/adventure-works) : vérifier la version et restaurer le fichier `AdventureWorksDW2025.bak` correspondant à votre instance.
- [Fichiers d’exercices SSIS](https://www.microsoft.com/en-us/download/details.aspx?id=56827) : les liens d'archive peuvent changer ; passer par la page du tutoriel ci-dessus et sélectionner « Creating a Simple ETL Package.zip ».
- Les exemples Microsoft comportent un fichier `SampleCurrencyData.txt` **à colonnes de largeur fixe**, et non notre `taux_change_tp.csv` séparé par des virgules. Il faut choisir le format d’import selon le fichier réel. Ne pas traiter le fichier officiel comme notre CSV de TP.

**Limite des sources annexées au projet :** « Learn SQL using MySQL » (Jamie Chan) introduit la logique des bases relationnelles, mais pas l’administration de SQL Server/SSIS. « Programmation Événementielle » (Marc Tejiogni) présente le développement VB.NET, mais pas la configuration des composants SSIS actuels. Ces documents ne sont donc pas des références de configuration SSIS pour ce lot.

# Références et prérequis — SSIS, chapitres 07 à 09

## Documentation Microsoft (configuration et syntaxes vérifiées)

- [Data Conversion Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/data-conversion-transformation?view=sql-server-ver17) : création de colonnes converties, alias, gestion des erreurs.
- [Types de données SSIS](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/integration-services-data-types?view=sql-server-ver17) : `DT_STR`, `DT_WSTR`, `DT_NUMERIC`, `DT_DBDATE`.
- [Cast dans les expressions SSIS](https://learn.microsoft.com/en-us/sql/integration-services/expressions/cast-ssis-expression?view=sql-server-ver17) : `(DT_NUMERIC,12,4)`, `(DT_WSTR,10)`.
- [Derived Column Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/derived-column-transformation?view=sql-server-ver17) : ajouter / remplacer les colonnes.
- [Fonctions d'expression SSIS](https://learn.microsoft.com/en-us/sql/integration-services/expressions/functions-ssis-expression?view=sql-server-ver17) : `TRIM`, `UPPER`, `LEN`, `ISNULL`.
- [Opérateur conditionnel `? :`](https://learn.microsoft.com/en-us/sql/integration-services/expressions/conditional-ssis-expression?view=sql-server-ver17) : condition à deux résultats.
- [Conditional Split Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/conditional-split-transformation?view=sql-server-ver17) : premier test vrai, sortie par défaut.
- [Data Flow et sorties d'erreur](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/data-flow?view=sql-server-ver17) : `ErrorCode`, `ErrorColumn`.
- [Wise Owl — SSIS Basics](https://www.wiseowl.co.uk/integration-services/videos/ssis-basics/) : démonstrations pour revoir l'éditeur de Data Flow.

## Matériel

Visual Studio avec l'extension SSIS Projects/SSDT, une instance SQL Server de **formation**, SSMS, et les fichiers CSV de ce lot. Exécuter `07 - Ressources/07-09 - Qualité et conversions/SQL/00_creer_tables_07_09.sql` **après** le script de création de `SSIS_Lab` du lot 04–06. `AdventureWorksDW2025` n'est pas modifiée ; ce lot poursuit la préparation de données avant les Lookup et les jointures qui viennent plus tard.

## Provenance des exercices

Les CSV sont des **données synthétiques créées pour ces exercices**, sans lien avec des cotations de devises réelles. Les règles métier et les nombres attendus ne viennent pas de Microsoft ; ils sont définis dans notre mini-cas. Les deux PDF annexés à la formation (SQL/MySQL et VB.NET) ne documentent pas les transformations SSIS : ils ne remplacent pas Microsoft Learn ici.

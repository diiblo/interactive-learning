/* LECTURE SEULE. Préconditions à vérifier sur l'instance LAB, pas en production. */
USE SSIS_Lab;
GO
SELECT name FROM sys.tables WHERE name IN (N'TauxProjet03',N'DW26_FactTaux',N'DW27_FactTaux');
IF OBJECT_ID(N'dbo.TauxProjet03',N'U') IS NOT NULL
 EXEC(N'SELECT COUNT_BIG(*) AS NbSource FROM dbo.TauxProjet03;');
IF OBJECT_ID(N'dbo.DW27_FactTaux',N'U') IS NOT NULL
 EXEC(N'SELECT COUNT_BIG(*) AS NbFaitsDW27 FROM dbo.DW27_FactTaux;');

/* ACTION ÉCRITURE LAB : réinitialise UNIQUEMENT la table de benchmark.
   À exécuter entre deux mesures, après avoir vérifié la base et l'environnement. */
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.DW28_BenchLignes',N'U') IS NULL
 THROW 52801,N'Créer DW28_BenchLignes avec 01_28_preparer_benchmark.sql.',1;
DELETE FROM dbo.DW28_BenchLignes;
SELECT COUNT(*) AS NbBenchApresReset FROM dbo.DW28_BenchLignes;

/* LECTURE SEULE. Attendu 21000 lignes si benchmark_21000.csv chargé intégralement. */
USE SSIS_Lab;
GO
SELECT COUNT(*) AS NbTotal,COUNT(DISTINCT LotSynth) AS NbLotsSynth
FROM dbo.DW28_BenchLignes;
SELECT LotSynth,COUNT(*) AS Nb
FROM dbo.DW28_BenchLignes GROUP BY LotSynth
HAVING COUNT(*)<>21;
SELECT LotSynth,FichierSource,Ligne,COUNT(*) AS Nb
FROM dbo.DW28_BenchLignes GROUP BY LotSynth,FichierSource,Ligne
HAVING COUNT(*)>1;
SELECT FichierSource,COUNT(*) AS Nb FROM dbo.DW28_BenchLignes GROUP BY FichierSource;
IF OBJECT_ID(N'dbo.DW27_FactTaux',N'U') IS NOT NULL
 EXEC(N'SELECT COUNT(*) AS NbDW27Inchange FROM dbo.DW27_FactTaux;');

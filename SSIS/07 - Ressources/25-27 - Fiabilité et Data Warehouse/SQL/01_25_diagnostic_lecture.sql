/* Lecture seule. SSIS_Lab sur instance de test. */
IF DB_ID(N'SSIS_Lab') IS NULL BEGIN PRINT N'SSIS_Lab absente'; RETURN; END;
IF OBJECT_ID(N'SSIS_Lab.dbo.TauxProjet03',N'U') IS NULL BEGIN PRINT N'TauxProjet03 absente'; RETURN; END;
SELECT FichierSource,COUNT_BIG(*) AS Nb FROM SSIS_Lab.dbo.TauxProjet03 GROUP BY FichierSource ORDER BY FichierSource;
SELECT COUNT_BIG(*) AS Total FROM SSIS_Lab.dbo.TauxProjet03;
IF OBJECT_ID(N'SSIS_Lab.dbo.JournalProjet03',N'U') IS NOT NULL
 SELECT TOP (30) ExecutionId,FichierSource,Etat,NbLignes,DateLog
 FROM SSIS_Lab.dbo.JournalProjet03 ORDER BY JournalId DESC;

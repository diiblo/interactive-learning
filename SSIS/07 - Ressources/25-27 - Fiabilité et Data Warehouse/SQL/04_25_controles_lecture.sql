/* LECTURE SEULE - controles apres execution REELLE du package, aucun donnees fictives injectees. */
IF DB_ID(N'SSIS_Lab') IS NULL BEGIN PRINT N'Pas de base SSIS_Lab'; RETURN; END;
IF OBJECT_ID(N'SSIS_Lab.dbo.StageTaux25',N'U') IS NULL BEGIN PRINT N'Creer StageTaux25'; RETURN; END;
SELECT FichierSource,COUNT_BIG(*) AS Nb FROM SSIS_Lab.dbo.TauxProjet03 GROUP BY FichierSource ORDER BY FichierSource;
SELECT COUNT_BIG(*) AS TotalTaux FROM SSIS_Lab.dbo.TauxProjet03;
SELECT TOP (30) ExecutionId,FichierSource,Etat,NbLignes,DateLog FROM SSIS_Lab.dbo.JournalProjet03 ORDER BY JournalId DESC;
SELECT ExecutionId,FichierSource,COUNT_BIG(*) AS LignesTransit FROM SSIS_Lab.dbo.StageTaux25
 GROUP BY ExecutionId,FichierSource ORDER BY ExecutionId,FichierSource;
SELECT ExecutionId,COUNT_BIG(*) AS NbFichiers, SUM(COALESCE(NbLignes,0)) AS NbLignesJournalisees
 FROM SSIS_Lab.dbo.JournalProjet03 WHERE Etat=N'SUCCES'
 GROUP BY ExecutionId ORDER BY ExecutionId DESC;

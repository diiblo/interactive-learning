/* Diagnostic SQL en lecture seule, valable après chaque étape. */
USE SSIS_Lab;
GO
SELECT FichierSource,COUNT(*) AS LignesEnCible,
       MIN(Ligne) AS LigneMin,MAX(Ligne) AS LigneMax
FROM dbo.TauxBatch_16_18
GROUP BY FichierSource ORDER BY FichierSource;
SELECT TOP (100) JournalId,Etape,Etat,NbLignes,FichierSource,DateLog
FROM dbo.JournalBatch_16_18 ORDER BY JournalId DESC;
SELECT FichierSource,Ligne,COUNT(*) AS Nb
FROM dbo.TauxBatch_16_18
GROUP BY FichierSource,Ligne HAVING COUNT(*)>1;

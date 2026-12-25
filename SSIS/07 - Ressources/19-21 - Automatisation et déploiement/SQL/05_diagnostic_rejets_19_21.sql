/* Lecture seule : distinguer lot incomplet, manque de journaux et événements. */
USE SSIS_Lab;
GO
SELECT FichierSource, COUNT(*) NbLignes, MIN(Ligne) PremierId, MAX(Ligne) DernierId
FROM dbo.TauxProjet03 GROUP BY FichierSource ORDER BY FichierSource;
SELECT ExecutionId,COUNT(*) NbFichiers, SUM(CASE WHEN Etat=N'SUCCES' THEN NbLignes ELSE 0 END) TotalReussi,
       MAX(DateLog) DernierJournal
FROM dbo.JournalProjet03 GROUP BY ExecutionId ORDER BY DernierJournal DESC;
SELECT TOP(20) SourceNom, CodeErreur, Description, DateEvenement
FROM dbo.EvenementsSSIS20 ORDER BY EvenementId DESC;
GO

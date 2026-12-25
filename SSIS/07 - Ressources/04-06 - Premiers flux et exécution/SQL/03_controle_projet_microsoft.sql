USE SSIS_Lab;
GO
SELECT COUNT(*) AS LignesImportees FROM dbo.TauxChangeMicrosoft;
SELECT TOP (15) AverageRate, CurrencyID, CurrencyDate, EndOfDayRate
FROM dbo.TauxChangeMicrosoft ORDER BY Id;
SELECT COUNT(*) AS CodesDeviseVides
FROM dbo.TauxChangeMicrosoft
WHERE NULLIF(LTRIM(RTRIM(CurrencyID)), '') IS NULL;
-- Le total de lignes attendu doit être calculé à partir du fichier Microsoft téléchargé.

USE SSIS_Lab;
GO
-- Après la toute première importation de notre CSV : 8 lignes attendues.
SELECT COUNT(*) AS NbLignes FROM dbo.TauxChangeBruts;
SELECT CurrencyID, COUNT(*) AS Nb
FROM dbo.TauxChangeBruts
GROUP BY CurrencyID ORDER BY CurrencyID;
-- Attendu : CHF=2, EUR=3, USD=3 si la table contient seulement 8 lignes.
SELECT TOP (20) AverageRate, CurrencyID, CurrencyDate, EndOfDayRate
FROM dbo.TauxChangeBruts ORDER BY Id;
-- Contrôles sur les textes : 0 ligne attendue pour notre CSV valide.
SELECT Id, CurrencyDate, AverageRate, EndOfDayRate
FROM dbo.TauxChangeBruts
WHERE TRY_CONVERT(DATE, CurrencyDate, 23) IS NULL
   OR TRY_CONVERT(DECIMAL(18,8), AverageRate) IS NULL
   OR TRY_CONVERT(DECIMAL(18,8), EndOfDayRate) IS NULL;

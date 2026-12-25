-- Chapitre 03 : explorer les métadonnées des futures tables de référence.
-- Lecture seule, pas d'insertion, de CREATE ou de DELETE.
USE [AdventureWorksDW2025];
GO
SELECT
    TABLE_NAME AS NomTable,
    COLUMN_NAME AS NomColonne,
    DATA_TYPE AS TypeSQL,
    ORDINAL_POSITION AS PositionColonne,
    IS_NULLABLE AS AccepteNull
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = N'dbo'
  AND TABLE_NAME IN (N'DimCurrency', N'DimDate', N'FactCurrencyRate')
ORDER BY TABLE_NAME, ORDINAL_POSITION;
GO

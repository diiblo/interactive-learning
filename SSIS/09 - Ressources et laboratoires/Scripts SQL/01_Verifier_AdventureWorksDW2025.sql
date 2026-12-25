-- Chapitre 02 : lecture seule de la base DW de Microsoft.
-- Pré-requis : AdventureWorksDW2025 doit déjà être restaurée.
USE [AdventureWorksDW2025];
GO
SELECT
    SCHEMA_NAME(t.schema_id) AS SchemaTable,
    t.name AS NomTable
FROM sys.tables AS t
WHERE t.name IN (N'DimCurrency', N'DimDate', N'FactCurrencyRate')
ORDER BY t.name;
GO
SELECT TOP (5)
    CurrencyKey,
    CurrencyAlternateKey,
    CurrencyName
FROM dbo.DimCurrency
ORDER BY CurrencyKey;
GO
SELECT COUNT_BIG(*) AS NombreDevise
FROM dbo.DimCurrency;
SELECT COUNT_BIG(*) AS NombreTaux
FROM dbo.FactCurrencyRate;
GO

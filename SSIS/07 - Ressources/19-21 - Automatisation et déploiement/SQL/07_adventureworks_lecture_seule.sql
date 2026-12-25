/* Extension facultative, lecture seule. N'écrit rien dans AdventureWorksDW2025. */
IF DB_ID(N'AdventureWorksDW2025') IS NULL
BEGIN
 PRINT N'AdventureWorksDW2025 absente : extension facultative ignorée.';
 RETURN;
END;
IF OBJECT_ID(N'AdventureWorksDW2025.dbo.DimCurrency',N'U') IS NOT NULL
BEGIN
 SELECT TOP(20) CurrencyKey, CurrencyAlternateKey, CurrencyName
 FROM AdventureWorksDW2025.dbo.DimCurrency ORDER BY CurrencyKey;
END;

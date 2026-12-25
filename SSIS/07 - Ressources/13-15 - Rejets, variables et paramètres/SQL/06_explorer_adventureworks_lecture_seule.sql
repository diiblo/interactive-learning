/* EXTENSION FACULTATIVE. Lecture seule sur AdventureWorksDW2025.
   AUCUNE écriture, aucun objet modifié. */
IF DB_ID(N'AdventureWorksDW2025') IS NULL
BEGIN
    PRINT N'AdventureWorksDW2025 est absente : extension facultative ignorée.';
END
ELSE
BEGIN
    IF OBJECT_ID(N'AdventureWorksDW2025.dbo.DimCurrency',N'U') IS NOT NULL
        EXEC(N'SELECT TOP (20) CurrencyAlternateKey,CurrencyName
              FROM AdventureWorksDW2025.dbo.DimCurrency
              ORDER BY CurrencyAlternateKey;');
    ELSE
        PRINT N'DimCurrency absente dans cette version de la base.';
    IF OBJECT_ID(N'AdventureWorksDW2025.dbo.FactCurrencyRate',N'U') IS NOT NULL
        EXEC(N'SELECT TOP (20) CurrencyKey,DateKey,AverageRate,EndOfDayRate
              FROM AdventureWorksDW2025.dbo.FactCurrencyRate
              ORDER BY DateKey DESC;');
    ELSE
        PRINT N'FactCurrencyRate absente dans cette version de la base.';
END;

-- CH27. Tables isolées pour tester les triggers sans modifier dbo.Commande.
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex27_Stock', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Ex27_Stock
    (
        Reference nvarchar(20) NOT NULL CONSTRAINT PK_Ex27_Stock PRIMARY KEY,
        Stock int NOT NULL,
        CONSTRAINT CK_Ex27_Stock_NonNegatif CHECK (Stock >= 0)
    );
END;
IF OBJECT_ID(N'dbo.Ex27_StockJournal', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Ex27_StockJournal
    (
        JournalID int IDENTITY(1,1) NOT NULL CONSTRAINT PK_Ex27_StockJournal PRIMARY KEY,
        Reference nvarchar(20) NOT NULL,
        AncienStock int NOT NULL,
        NouveauStock int NOT NULL,
        DateEvenement datetime2(0) NOT NULL CONSTRAINT DF_Ex27_StockJournal_Date DEFAULT SYSDATETIME()
    );
END;
GO
INSERT INTO dbo.Ex27_Stock(Reference, Stock)
SELECT v.Reference, v.Stock
FROM (VALUES (N'EX27-A', 10), (N'EX27-B', 20)) AS v(Reference, Stock)
WHERE NOT EXISTS (SELECT 1 FROM dbo.Ex27_Stock AS p WHERE p.Reference = v.Reference);
SELECT Reference, Stock FROM dbo.Ex27_Stock ORDER BY Reference;

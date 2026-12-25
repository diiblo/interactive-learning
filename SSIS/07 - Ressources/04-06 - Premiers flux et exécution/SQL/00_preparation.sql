/* SSIS lot 04–06 : exécuter UNIQUEMENT sur une instance de formation.
   Aucune écriture dans AdventureWorksDW2025. */
IF DB_ID(N'SSIS_Lab') IS NULL
    EXEC(N'CREATE DATABASE SSIS_Lab');
GO
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.TauxChangeBruts', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.TauxChangeBruts (
        Id BIGINT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        AverageRate VARCHAR(50) NOT NULL,
        CurrencyID VARCHAR(10) NOT NULL,
        CurrencyDate VARCHAR(50) NOT NULL,
        EndOfDayRate VARCHAR(50) NOT NULL,
        DateInsertion DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;
GO
IF OBJECT_ID(N'dbo.TauxChangeMicrosoft', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.TauxChangeMicrosoft (
        Id BIGINT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        AverageRate VARCHAR(60) NOT NULL,
        CurrencyID VARCHAR(20) NOT NULL,
        CurrencyDate VARCHAR(60) NOT NULL,
        EndOfDayRate VARCHAR(60) NOT NULL,
        DateInsertion DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;
GO
IF OBJECT_ID(N'dbo.JournalExecution', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.JournalExecution (
        Id BIGINT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        Etape VARCHAR(100) NOT NULL,
        Statut VARCHAR(30) NOT NULL,
        Detail NVARCHAR(1000) NULL,
        DateExecution DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;
GO
IF OBJECT_ID(N'dbo.DimCurrencyCopie', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.DimCurrencyCopie (
        CurrencyKey INT NOT NULL,
        CurrencyAlternateKey NCHAR(3) NULL,
        CurrencyName NVARCHAR(50) NULL
    );
END;
GO
SELECT DB_NAME() AS BaseCourante,
       OBJECT_ID(N'dbo.TauxChangeBruts', N'U') AS TableDeStage;

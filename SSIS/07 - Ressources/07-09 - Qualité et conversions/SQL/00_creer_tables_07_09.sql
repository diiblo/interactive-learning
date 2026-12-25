/* SSIS 07–09 : SQL Server, instance de formation uniquement.
   Base SSIS_Lab déjà créée par 04–06 ; ne touche PAS AdventureWorksDW2025.
   Aucune suppression de table existante ni de données des chapitres précédents. */
IF DB_ID(N'SSIS_Lab') IS NULL
BEGIN
    THROW 50001, N'Exécuter d’abord le script 00_preparation.sql du lot 04-06 pour créer SSIS_Lab.', 1;
END;
GO
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.TauxConvertis', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.TauxConvertis (
        Ligne INT NOT NULL PRIMARY KEY,
        CodeDevise VARCHAR(20) NULL,
        DateTaux DATE NOT NULL,
        TauxMoyen DECIMAL(12,4) NOT NULL,
        TauxCloture DECIMAL(12,4) NOT NULL,
        Canal VARCHAR(30) NULL,
        DateChargement DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;
GO
IF OBJECT_ID(N'dbo.RejetsTechniques', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.RejetsTechniques (
        Id BIGINT IDENTITY(1,1) PRIMARY KEY,
        LigneSource VARCHAR(10) NULL,
        CodeDeviseSource VARCHAR(20) NULL,
        DateTauxSource VARCHAR(30) NULL,
        TauxMoyenSource VARCHAR(30) NULL,
        TauxClotureSource VARCHAR(30) NULL,
        CanalSource VARCHAR(30) NULL,
        ErrorCode INT NULL,
        ErrorColumn INT NULL,
        DateRejet DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;
GO
IF OBJECT_ID(N'dbo.TauxEnrichis', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.TauxEnrichis (
        Ligne INT NOT NULL PRIMARY KEY,
        CodeDeviseNet NVARCHAR(10) NOT NULL,
        DateTaux DATE NOT NULL,
        TauxMoyen DECIMAL(12,4) NOT NULL,
        TauxCloture DECIMAL(12,4) NOT NULL,
        CanalNet NVARCHAR(20) NOT NULL,
        EcartTaux DECIMAL(12,4) NOT NULL,
        MotifRejet NVARCHAR(30) NOT NULL,
        DateChargement DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;
GO
/* Les quatre sorties du chapitre 09 possèdent volontairement le même contrat.
   Tables explicites : les mappings OLE DB sont ainsi reproductibles. */
IF OBJECT_ID(N'dbo.TauxValidesWeb', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.TauxValidesWeb (
        Ligne INT NOT NULL PRIMARY KEY, CodeDeviseNet NVARCHAR(10) NOT NULL,
        DateTaux DATE NOT NULL, TauxMoyen DECIMAL(12,4) NOT NULL,
        TauxCloture DECIMAL(12,4) NOT NULL, CanalNet NVARCHAR(20) NOT NULL,
        EcartTaux DECIMAL(12,4) NOT NULL, MotifRejet NVARCHAR(30) NOT NULL,
        DateChargement DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;
GO
IF OBJECT_ID(N'dbo.TauxValidesAutres', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.TauxValidesAutres (
        Ligne INT NOT NULL PRIMARY KEY, CodeDeviseNet NVARCHAR(10) NOT NULL,
        DateTaux DATE NOT NULL, TauxMoyen DECIMAL(12,4) NOT NULL,
        TauxCloture DECIMAL(12,4) NOT NULL, CanalNet NVARCHAR(20) NOT NULL,
        EcartTaux DECIMAL(12,4) NOT NULL, MotifRejet NVARCHAR(30) NOT NULL,
        DateChargement DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;
GO
IF OBJECT_ID(N'dbo.RejetsMetier', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.RejetsMetier (
        Ligne INT NOT NULL PRIMARY KEY, CodeDeviseNet NVARCHAR(10) NOT NULL,
        DateTaux DATE NOT NULL, TauxMoyen DECIMAL(12,4) NOT NULL,
        TauxCloture DECIMAL(12,4) NOT NULL, CanalNet NVARCHAR(20) NOT NULL,
        EcartTaux DECIMAL(12,4) NOT NULL, MotifRejet NVARCHAR(30) NOT NULL,
        DateChargement DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;
GO
IF OBJECT_ID(N'dbo.TauxQuarantaine', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.TauxQuarantaine (
        Ligne INT NOT NULL PRIMARY KEY, CodeDeviseNet NVARCHAR(10) NOT NULL,
        DateTaux DATE NOT NULL, TauxMoyen DECIMAL(12,4) NOT NULL,
        TauxCloture DECIMAL(12,4) NOT NULL, CanalNet NVARCHAR(20) NOT NULL,
        EcartTaux DECIMAL(12,4) NOT NULL, MotifRejet NVARCHAR(30) NOT NULL,
        DateChargement DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;
GO
SELECT 'Tables du lot 07-09 prêtes' AS Etat;

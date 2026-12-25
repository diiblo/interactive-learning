/* SSIS 13–15 — SCRIPT À EXÉCUTER UNIQUEMENT DANS L'INSTANCE DE LABORATOIRE.
   Création conditionnelle, sans purge générale. Les sources CH09 et CH10 doivent exister. */
IF DB_ID(N'SSIS_Lab') IS NULL THROW 50300, N'SSIS_Lab absente. Installer les lots précédents.',1;
GO
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.RejetsTechniques',N'U') IS NULL
   OR OBJECT_ID(N'dbo.RejetsMetier',N'U') IS NULL
   OR OBJECT_ID(N'dbo.TauxSansReference',N'U') IS NULL
   OR OBJECT_ID(N'dbo.TauxValidesWeb',N'U') IS NULL
   OR OBJECT_ID(N'dbo.TauxValidesAutres',N'U') IS NULL
    THROW 50301, N'Tables prérequises CH09/CH10 absentes : terminer les lots précédents.',1;
GO
IF OBJECT_ID(N'dbo.RejetsCentralises',N'U') IS NULL
CREATE TABLE dbo.RejetsCentralises (
    LotId NVARCHAR(50) NOT NULL,
    TypeRejet NVARCHAR(20) NOT NULL,
    LigneSource NVARCHAR(20) NOT NULL,
    CodeDeviseBrut NVARCHAR(40) NULL,
    DateTauxBrute NVARCHAR(40) NULL,
    TauxMoyenBrut NVARCHAR(40) NULL,
    Motif NVARCHAR(100) NOT NULL,
    ErrorCode INT NULL,
    ErrorColumn INT NULL,
    DateRejet DATETIME2(0) NOT NULL CONSTRAINT DF_RejetsCentralises_Date DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_RejetsCentralises PRIMARY KEY (LotId,TypeRejet,LigneSource),
    CONSTRAINT CK_RejetsCentralises_Type CHECK (TypeRejet IN (N'TECHNIQUE',N'METIER',N'REFERENCE'))
);
GO
IF OBJECT_ID(N'dbo.TauxChargementVariable',N'U') IS NULL
CREATE TABLE dbo.TauxChargementVariable (
    LotId NVARCHAR(50) NOT NULL,
    Ligne INT NOT NULL,
    CodeDeviseNet NVARCHAR(10) NOT NULL,
    DateTaux DATE NOT NULL,
    TauxMoyen DECIMAL(12,4) NOT NULL,
    TauxCloture DECIMAL(12,4) NOT NULL,
    CanalNet NVARCHAR(20) NOT NULL,
    DateChargement DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_TauxChargementVariable PRIMARY KEY (LotId,Ligne)
);
GO
IF OBJECT_ID(N'dbo.TauxChargementParam',N'U') IS NULL
CREATE TABLE dbo.TauxChargementParam (
    LotId NVARCHAR(50) NOT NULL,
    Ligne INT NOT NULL,
    CodeDeviseNet NVARCHAR(10) NOT NULL,
    DateTaux DATE NOT NULL,
    TauxMoyen DECIMAL(12,4) NOT NULL,
    TauxCloture DECIMAL(12,4) NOT NULL,
    CanalNet NVARCHAR(20) NOT NULL,
    DateChargement DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_TauxChargementParam PRIMARY KEY (LotId,Ligne)
);
GO
IF OBJECT_ID(N'dbo.BilanExecutionLot',N'U') IS NULL
CREATE TABLE dbo.BilanExecutionLot (
    LotId NVARCHAR(50) NOT NULL PRIMARY KEY,
    Chapitre INT NOT NULL,
    NbChargees INT NOT NULL CHECK (NbChargees>=0),
    DateBilan DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
);
GO
/* Vue qui unifie les schémas, conserve les causes et ne « répare » aucune donnée.
   CONVERT explicites pour les trois branches du UNION ALL. */
CREATE OR ALTER VIEW dbo.vRejetsSourceCH13 AS
 SELECT CAST(N'TECHNIQUE' AS NVARCHAR(20)) TypeRejet,
        CONVERT(NVARCHAR(20),t.LigneSource) LigneSource,
        CONVERT(NVARCHAR(40),t.CodeDeviseSource) CodeDeviseBrut,
        CONVERT(NVARCHAR(40),t.DateTauxSource) DateTauxBrute,
        CONVERT(NVARCHAR(40),t.TauxMoyenSource) TauxMoyenBrut,
        CAST(N'ERREUR_DE_CONVERSION' AS NVARCHAR(100)) Motif,
        t.ErrorCode, t.ErrorColumn
 FROM dbo.RejetsTechniques t
 UNION ALL
 SELECT CAST(N'METIER' AS NVARCHAR(20)),CONVERT(NVARCHAR(20),m.Ligne),
        CONVERT(NVARCHAR(40),m.CodeDeviseNet),CONVERT(NVARCHAR(40),m.DateTaux,23),
        CONVERT(NVARCHAR(40),m.TauxMoyen),CONVERT(NVARCHAR(100),m.MotifRejet),
        CAST(NULL AS INT),CAST(NULL AS INT)
 FROM dbo.RejetsMetier m
 UNION ALL
 SELECT CAST(N'REFERENCE' AS NVARCHAR(20)),CONVERT(NVARCHAR(20),r.Ligne),
        CONVERT(NVARCHAR(40),r.CodeDeviseNet),CONVERT(NVARCHAR(40),r.DateTaux,23),
        CONVERT(NVARCHAR(40),r.TauxMoyen),
        CAST(N'ABSENTE_DU_REFERENTIEL' AS NVARCHAR(100)),
        CAST(NULL AS INT),CAST(NULL AS INT)
 FROM dbo.TauxSansReference r;
GO
SELECT N'Tables et vue 13–15 prêtes' AS Etat;

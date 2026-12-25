/* Exécuter sur une instance d'apprentissage seulement.
   Les tables 07–09 sont prérequises; pas de modification d'AdventureWorksDW2025. */
IF DB_ID(N'SSIS_Lab') IS NULL
    THROW 50120, N'SSIS_Lab absente : installer le lot 04-06.', 1;
GO
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.TauxValidesWeb',N'U') IS NULL OR OBJECT_ID(N'dbo.TauxValidesAutres',N'U') IS NULL
    THROW 50121, N'Tables du chapitre 09 absentes : installer le lot 07-09.', 1;
GO
IF OBJECT_ID(N'dbo.RefDevise',N'U') IS NULL
CREATE TABLE dbo.RefDevise (
    CodeDevise NVARCHAR(10) NOT NULL PRIMARY KEY,
    FamilleDevise NVARCHAR(30) NOT NULL,
    LibelleDevise NVARCHAR(60) NOT NULL
);
GO
IF OBJECT_ID(N'dbo.TauxAvecReference',N'U') IS NULL
CREATE TABLE dbo.TauxAvecReference (
    Ligne INT NOT NULL PRIMARY KEY,
    CodeDeviseNet NVARCHAR(10) NOT NULL,
    DateTaux DATE NOT NULL,
    TauxMoyen DECIMAL(12,4) NOT NULL,
    TauxCloture DECIMAL(12,4) NOT NULL,
    CanalNet NVARCHAR(20) NOT NULL,
    FamilleDevise NVARCHAR(30) NOT NULL,
    LibelleDevise NVARCHAR(60) NOT NULL
);
GO
IF OBJECT_ID(N'dbo.TauxSansReference',N'U') IS NULL
CREATE TABLE dbo.TauxSansReference (
    Ligne INT NOT NULL PRIMARY KEY,
    CodeDeviseNet NVARCHAR(10) NOT NULL,
    DateTaux DATE NOT NULL,
    TauxMoyen DECIMAL(12,4) NOT NULL,
    TauxCloture DECIMAL(12,4) NOT NULL,
    CanalNet NVARCHAR(20) NOT NULL
);
GO
IF OBJECT_ID(N'dbo.ControleTauxExterne',N'U') IS NULL
CREATE TABLE dbo.ControleTauxExterne (
    Ligne INT NOT NULL PRIMARY KEY,
    TauxControle DECIMAL(12,4) NOT NULL
);
GO
IF OBJECT_ID(N'dbo.TauxRapproches',N'U') IS NULL
CREATE TABLE dbo.TauxRapproches (
    Ligne INT NOT NULL PRIMARY KEY,
    LigneSource INT NULL,
    LigneControle INT NULL,
    TauxSource DECIMAL(12,4) NULL,
    TauxControle DECIMAL(12,4) NULL,
    Statut NVARCHAR(20) NOT NULL,
    CONSTRAINT CK_TauxRapproches_Statut CHECK
       (Statut IN (N'APPARIE',N'SOURCE_SEULE',N'CONTROLE_SEUL'))
);
GO
IF OBJECT_ID(N'dbo.SyntheseStatut',N'U') IS NULL
CREATE TABLE dbo.SyntheseStatut (
    Statut NVARCHAR(20) NOT NULL PRIMARY KEY,
    NbLignes BIGINT NOT NULL
);
GO
SELECT N'Tables 10-12 prêtes' AS Etat;

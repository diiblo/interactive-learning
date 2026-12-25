/* À lancer dans SSMS uniquement sur une instance de laboratoire.
   Ne purge aucune table, ne touche pas AdventureWorksDW2025. */
IF DB_ID(N'SSIS_Lab') IS NULL
    THROW 51900, N'SSIS_Lab absente : preparer la base de laboratoire.', 1;
GO
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.TauxProjet03',N'U') IS NULL
BEGIN
    CREATE TABLE dbo.TauxProjet03 (
        FichierSource NVARCHAR(512) NOT NULL,
        Ligne INT NOT NULL,
        CodeDeviseNet NVARCHAR(10) NOT NULL,
        DateTaux DATE NOT NULL,
        TauxMoyen DECIMAL(12,4) NOT NULL,
        TauxCloture DECIMAL(12,4) NOT NULL,
        CanalNet NVARCHAR(20) NOT NULL,
        ChargeLe DATETIME2(0) NOT NULL CONSTRAINT DF_TauxProjet03_Charge DEFAULT SYSUTCDATETIME(),
        CONSTRAINT PK_TauxProjet03 PRIMARY KEY(FichierSource,Ligne)
    );
END;
GO
IF OBJECT_ID(N'dbo.JournalProjet03',N'U') IS NULL
BEGIN
    CREATE TABLE dbo.JournalProjet03 (
        JournalId BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_JournalProjet03 PRIMARY KEY,
        ExecutionId NVARCHAR(36) NOT NULL,
        FichierSource NVARCHAR(512) NOT NULL,
        Etat NVARCHAR(10) NOT NULL,
        NbLignes INT NULL,
        DateLog DATETIME2(0) NOT NULL CONSTRAINT DF_JournalProjet03_Date DEFAULT SYSUTCDATETIME(),
        CONSTRAINT UQ_JournalProjet03_RunFichier UNIQUE(ExecutionId,FichierSource),
        CONSTRAINT CK_JournalProjet03_Etat CHECK(Etat IN (N'SUCCES',N'ECHEC',N'VIDE'))
    );
END;
GO
IF OBJECT_ID(N'dbo.EvenementsSSIS20',N'U') IS NULL
BEGIN
    CREATE TABLE dbo.EvenementsSSIS20 (
        EvenementId BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_EvenementsSSIS20 PRIMARY KEY,
        SourceNom NVARCHAR(256) NULL,
        CodeErreur INT NULL,
        Description NVARCHAR(4000) NULL,
        DateEvenement DATETIME2(0) NOT NULL CONSTRAINT DF_EvenementsSSIS20_Date DEFAULT SYSUTCDATETIME()
    );
END;
GO
SELECT DB_NAME() AS BaseCourante,
 OBJECT_ID(N'dbo.TauxProjet03',N'U') AS TableTaux,
 OBJECT_ID(N'dbo.JournalProjet03',N'U') AS TableJournal,
 OBJECT_ID(N'dbo.EvenementsSSIS20',N'U') AS TableEvenements;

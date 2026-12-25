/* SSIS 16–18. Exécuter exclusivement sur votre INSTANCE DE LABORATOIRE via SSMS.
   Script idempotent de préparation : aucune purge, aucune modification AdventureWorksDW2025. */
IF DB_ID(N'SSIS_Lab') IS NULL
    THROW 51600, N'Base SSIS_Lab absente : préparer le laboratoire avant ce lot.', 1;
GO
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.TauxBatch_16_18',N'U') IS NULL
BEGIN
    CREATE TABLE dbo.TauxBatch_16_18 (
        FichierSource NVARCHAR(512) NOT NULL,
        Ligne INT NOT NULL,
        CodeDeviseNet NVARCHAR(10) NOT NULL,
        DateTaux DATE NOT NULL,
        TauxMoyen DECIMAL(12,4) NOT NULL,
        TauxCloture DECIMAL(12,4) NOT NULL,
        CanalNet NVARCHAR(20) NOT NULL,
        ChargeLe DATETIME2(0) NOT NULL CONSTRAINT DF_TauxBatch_1618_Date DEFAULT SYSUTCDATETIME(),
        CONSTRAINT PK_TauxBatch_1618 PRIMARY KEY (FichierSource, Ligne)
    );
END;
GO
IF OBJECT_ID(N'dbo.JournalBatch_16_18',N'U') IS NULL
BEGIN
    CREATE TABLE dbo.JournalBatch_16_18 (
        JournalId BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_JournalBatch_1618 PRIMARY KEY,
        FichierSource NVARCHAR(512) NOT NULL,
        Etape NVARCHAR(10) NOT NULL,
        Etat NVARCHAR(10) NOT NULL,
        NbLignes INT NULL,
        Details NVARCHAR(200) NULL,
        DateLog DATETIME2(0) NOT NULL CONSTRAINT DF_JournalBatch_1618_Date DEFAULT SYSUTCDATETIME(),
        CONSTRAINT CK_JournalBatch_1618_Etape CHECK (Etape IN (N'CH16',N'CH17',N'CH18')),
        CONSTRAINT CK_JournalBatch_1618_Etat CHECK (Etat IN (N'SUCCES',N'VIDE',N'ECHEC'))
    );
    CREATE INDEX IX_JournalBatch_1618_EtapeFichier
        ON dbo.JournalBatch_16_18 (Etape,FichierSource,DateLog DESC);
END;
GO
SELECT DB_NAME() AS BaseCourante,
       OBJECT_ID(N'dbo.TauxBatch_16_18',N'U') AS ObjetCible,
       OBJECT_ID(N'dbo.JournalBatch_16_18',N'U') AS ObjetJournal;

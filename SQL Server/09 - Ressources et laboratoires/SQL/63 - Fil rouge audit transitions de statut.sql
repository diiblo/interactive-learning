-- Jalon 19. Audit de statuts UNIQUEMENT sur deux commandes fictives.
-- Ne pas installer ce trigger sur dbo.Commande (les vrais jalons).
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex27_CommandeStatut', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Ex27_CommandeStatut
    (
        Numero nvarchar(30) NOT NULL CONSTRAINT PK_Ex27_CommandeStatut PRIMARY KEY,
        Statut nvarchar(20) NOT NULL,
        CONSTRAINT CK_Ex27_CommandeStatut_Statut CHECK (Statut IN (N'Brouillon',N'Confirmee',N'Annulee'))
    );
END;
IF OBJECT_ID(N'dbo.Ex27_StatutJournal', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Ex27_StatutJournal
    (
        JournalID int IDENTITY(1,1) NOT NULL CONSTRAINT PK_Ex27_StatutJournal PRIMARY KEY,
        Numero nvarchar(30) NOT NULL,
        AncienStatut nvarchar(20) NOT NULL,
        NouveauStatut nvarchar(20) NOT NULL,
        DateEvenement datetime2(0) NOT NULL CONSTRAINT DF_Ex27_StatutJournal_Date DEFAULT SYSDATETIME()
    );
END;
GO
INSERT INTO dbo.Ex27_CommandeStatut(Numero,Statut)
SELECT x.Numero, x.Statut
FROM (VALUES (N'EX27-C01',N'Brouillon'),(N'EX27-C02',N'Brouillon')) AS x(Numero,Statut)
WHERE NOT EXISTS (SELECT 1 FROM dbo.Ex27_CommandeStatut AS t WHERE t.Numero=x.Numero);
GO
CREATE OR ALTER TRIGGER dbo.trg_LBD_Ex27_Statut_Audit
ON dbo.Ex27_CommandeStatut
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO dbo.Ex27_StatutJournal(Numero,AncienStatut,NouveauStatut)
    SELECT i.Numero, d.Statut, i.Statut
    FROM inserted AS i
    JOIN deleted AS d ON d.Numero = i.Numero
    WHERE i.Statut <> d.Statut;
END;
GO
-- Démontrer deux transitions dans UNE instruction, toutes annulées ensuite.
BEGIN TRANSACTION;
UPDATE dbo.Ex27_CommandeStatut SET Statut = N'Confirmee'
WHERE Numero IN (N'EX27-C01', N'EX27-C02');
SELECT Numero, AncienStatut, NouveauStatut FROM dbo.Ex27_StatutJournal ORDER BY Numero;
ROLLBACK TRANSACTION;
GO
SELECT Numero, Statut FROM dbo.Ex27_CommandeStatut ORDER BY Numero;

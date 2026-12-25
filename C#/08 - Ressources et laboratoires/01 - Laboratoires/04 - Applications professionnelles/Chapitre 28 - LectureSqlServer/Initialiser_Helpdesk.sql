/* EXCLUSIVEMENT POUR UN LABORATOIRE LOCAL — crée la base LBD_Helpdesk si absente.
   Ne supprime ni ne modifie aucune base existante autre que les lignes d'amorce
   de dbo.Tickets quand elles n'existent pas. Exécuter dans SSMS ou sqlcmd.
*/
IF DB_ID(N'LBD_Helpdesk') IS NULL
BEGIN
    CREATE DATABASE [LBD_Helpdesk];
END;
GO
USE [LBD_Helpdesk];
GO
IF OBJECT_ID(N'dbo.Tickets', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Tickets
    (
        Id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_Tickets PRIMARY KEY,
        Sujet NVARCHAR(120) NOT NULL,
        EstClos BIT NOT NULL CONSTRAINT DF_Tickets_EstClos DEFAULT (0)
    );
END;
GO
IF NOT EXISTS (SELECT 1 FROM dbo.Tickets WHERE Sujet = N'Écran noir')
    INSERT INTO dbo.Tickets (Sujet, EstClos) VALUES (N'Écran noir', 0);
IF NOT EXISTS (SELECT 1 FROM dbo.Tickets WHERE Sujet = N'Clavier défectueux')
    INSERT INTO dbo.Tickets (Sujet, EstClos) VALUES (N'Clavier défectueux', 0);
IF NOT EXISTS (SELECT 1 FROM dbo.Tickets WHERE Sujet = N'Compte réactivé')
    INSERT INTO dbo.Tickets (Sujet, EstClos) VALUES (N'Compte réactivé', 1);
GO
SELECT Id, Sujet, EstClos FROM dbo.Tickets ORDER BY Id;
GO

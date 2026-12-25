-- SQL Server Learning by Doing — Chapitre 17
-- Pré-requis : 31 - Preparation base de laboratoire.sql
-- Script NON destructif : ne supprime ni tables ni données existantes.
-- IMPORTANT : IF OBJECT_ID ne valide pas un schéma préexistant.
USE [LBD_GestionCommerciale];
GO

IF OBJECT_ID(N'dbo.Client', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Client (
        ClientID int IDENTITY(1,1) NOT NULL,
        Nom nvarchar(100) NOT NULL,
        Email nvarchar(255) NOT NULL,
        Actif bit NOT NULL CONSTRAINT DF_Client_Actif DEFAULT (1),
        CONSTRAINT PK_Client PRIMARY KEY (ClientID),
        CONSTRAINT UQ_Client_Email UNIQUE (Email)
    );
END;
GO

IF OBJECT_ID(N'dbo.Produit', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Produit (
        ProduitID int IDENTITY(1,1) NOT NULL,
        Reference nvarchar(30) NOT NULL,
        Libelle nvarchar(120) NOT NULL,
        PrixCatalogue decimal(10,2) NOT NULL,
        Actif bit NOT NULL CONSTRAINT DF_Produit_Actif DEFAULT (1),
        CONSTRAINT PK_Produit PRIMARY KEY (ProduitID),
        CONSTRAINT UQ_Produit_Reference UNIQUE (Reference),
        CONSTRAINT CK_Produit_Prix CHECK (PrixCatalogue >= 0)
    );
END;
GO

IF OBJECT_ID(N'dbo.Commande', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Commande (
        CommandeID int IDENTITY(1,1) NOT NULL,
        NumeroCommande nvarchar(30) NOT NULL,
        ClientID int NOT NULL,
        DateCommande date NOT NULL
            CONSTRAINT DF_Commande_Date DEFAULT (CONVERT(date, GETDATE())),
        Statut nvarchar(20) NOT NULL
            CONSTRAINT DF_Commande_Statut DEFAULT (N'Brouillon'),
        CONSTRAINT PK_Commande PRIMARY KEY (CommandeID),
        CONSTRAINT UQ_Commande_Numero UNIQUE (NumeroCommande),
        CONSTRAINT FK_Commande_Client FOREIGN KEY (ClientID)
            REFERENCES dbo.Client (ClientID),
        CONSTRAINT CK_Commande_Statut CHECK (
            Statut IN (N'Brouillon', N'Confirmee', N'Annulee')
        )
    );
END;
GO

IF OBJECT_ID(N'dbo.LigneCommande', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.LigneCommande (
        CommandeID int NOT NULL,
        ProduitID int NOT NULL,
        Quantite int NOT NULL,
        PrixUnitaire decimal(10,2) NOT NULL,
        CONSTRAINT PK_LigneCommande PRIMARY KEY (CommandeID, ProduitID),
        CONSTRAINT FK_LigneCommande_Commande FOREIGN KEY (CommandeID)
            REFERENCES dbo.Commande (CommandeID),
        CONSTRAINT FK_LigneCommande_Produit FOREIGN KEY (ProduitID)
            REFERENCES dbo.Produit (ProduitID),
        CONSTRAINT CK_LigneCommande_Quantite CHECK (Quantite > 0),
        CONSTRAINT CK_LigneCommande_Prix CHECK (PrixUnitaire >= 0)
    );
END;
GO

-- Vérifications rapides.
SELECT DB_NAME() AS BaseActive;
SELECT name AS TablePresente
FROM sys.tables
WHERE name IN (N'Client', N'Produit', N'Commande', N'LigneCommande')
ORDER BY name;

SELECT fk.name AS NomContrainte,
       OBJECT_NAME(fk.parent_object_id) AS TableEnfant,
       OBJECT_NAME(fk.referenced_object_id) AS TableParent
FROM sys.foreign_keys AS fk
WHERE OBJECT_NAME(fk.parent_object_id) IN (N'Commande', N'LigneCommande')
ORDER BY TableEnfant, NomContrainte;

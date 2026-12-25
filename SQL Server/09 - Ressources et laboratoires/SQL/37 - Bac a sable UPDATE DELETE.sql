-- Chapitre 19 : données contrôlées, UNIQUEMENT dans LBD_GestionCommerciale.
-- ATTENTION : le script réinitialise Ex19_Reservation et Ex19_Produit.
-- Toute expérience déjà faite dans ces deux tables sera effacée.
-- Il ne touche JAMAIS AdventureWorks, dbo.Produit ou dbo.Commande.
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex19_Produit', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Ex19_Produit (
        ProduitID int NOT NULL CONSTRAINT PK_Ex19_Produit PRIMARY KEY,
        Reference nvarchar(30) NOT NULL CONSTRAINT UQ_Ex19_Produit UNIQUE,
        PrixCatalogue decimal(10,2) NOT NULL,
        Actif bit NOT NULL CONSTRAINT DF_Ex19_Actif DEFAULT (1),
        CONSTRAINT CK_Ex19_Prix CHECK (PrixCatalogue >= 0)
    );
END;
GO
IF OBJECT_ID(N'dbo.Ex19_Reservation', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Ex19_Reservation (
        ReservationID int NOT NULL CONSTRAINT PK_Ex19_Reservation PRIMARY KEY,
        ProduitID int NOT NULL,
        CONSTRAINT FK_Ex19_Reservation_Produit FOREIGN KEY (ProduitID)
            REFERENCES dbo.Ex19_Produit (ProduitID)
    );
END;
GO
-- Réinitialisation limitée STRICTEMENT aux deux tables Ex19_*.
DELETE FROM dbo.Ex19_Reservation;
DELETE FROM dbo.Ex19_Produit;
INSERT INTO dbo.Ex19_Produit (ProduitID, Reference, PrixCatalogue, Actif)
VALUES
    (101, N'CLAV-001', 39.90, 1),
    (102, N'SOUR-002', 19.50, 1),
    (103, N'ECR-003', 149.00, 1),
    (104, N'CASQ-004', 59.00, 1);
INSERT INTO dbo.Ex19_Reservation (ReservationID, ProduitID)
VALUES (1, 101);
SELECT Reference, PrixCatalogue, Actif
FROM dbo.Ex19_Produit ORDER BY Reference;
SELECT ReservationID, ProduitID
FROM dbo.Ex19_Reservation ORDER BY ReservationID;

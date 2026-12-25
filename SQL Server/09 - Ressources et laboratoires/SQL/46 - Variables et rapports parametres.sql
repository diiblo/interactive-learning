-- Chapitre 22 : uniquement SELECT / variables. Base LAB, jamais AdventureWorks.
-- Pré-requis 31 + 32 + 33 ; aucun DML sur les tables.
USE [LBD_GestionCommerciale];
GO
DECLARE @Seuil decimal(10,2) = 20.00;
SELECT Reference, PrixCatalogue
FROM dbo.Produit WHERE PrixCatalogue >= @Seuil
ORDER BY PrixCatalogue, Reference;

DECLARE @Numero nvarchar(30) = N'COM-001';
DECLARE @Total decimal(12,2);
SET @Total = (
    SELECT SUM(l.Quantite * l.PrixUnitaire)
    FROM dbo.Commande AS co
    INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    WHERE co.NumeroCommande = @Numero
);
SELECT @Numero AS Commande, @Total AS TotalHistorique; -- 99.30 sur le jeu initial
GO
-- Second lot : variable indépendante.
DECLARE @Libelle nvarchar(120) = N'Ancien';
SELECT @Libelle = Libelle FROM dbo.Produit WHERE Reference = N'ABSENTE-22';
SELECT @Libelle AS SansLigneSelect; -- Ancien
SET @Libelle = (SELECT Libelle FROM dbo.Produit WHERE Reference = N'ABSENTE-22');
SELECT @Libelle AS SansLigneSet; -- NULL
GO

-- Recette chapitre 22 : aucun ajout de données, aucun compte IDENTITY supposé.
USE [LBD_GestionCommerciale];
GO
DECLARE @Clavier decimal(10,2) = 39.90;
DECLARE @Souris decimal(10,2) = 19.50;
SELECT @Clavier + @Souris AS DeuxProduits; -- 59.40

DECLARE @Reference nvarchar(30) = N'CLAV-001';
DECLARE @Prix decimal(10,2);
SET @Prix = (SELECT PrixCatalogue FROM dbo.Produit WHERE Reference = @Reference);
SELECT @Reference AS ReferenceProduit, @Prix AS PrixCatalogue;
GO
-- La déclaration précédente n'est plus accessible après GO.
DECLARE @Reference nvarchar(30) = N'SOUR-002';
SELECT @Reference AS NouvelleVariable, COUNT(*) AS Nb
FROM dbo.Produit WHERE Reference = @Reference;
GO

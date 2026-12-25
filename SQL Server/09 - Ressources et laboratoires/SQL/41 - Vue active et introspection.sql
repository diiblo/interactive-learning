-- Chapitre 20 : une vue sur le laboratoire, aucune donnée supprimée.
USE [LBD_GestionCommerciale];
GO
SELECT name AS Colonne, is_nullable
FROM sys.columns
WHERE object_id = OBJECT_ID(N'dbo.Produit', N'U')
ORDER BY column_id;
GO
CREATE OR ALTER VIEW dbo.v_ProduitsActifs
AS
SELECT Reference, Libelle, PrixCatalogue
FROM dbo.Produit
WHERE Actif = 1;
GO
SELECT Reference, Libelle, PrixCatalogue
FROM dbo.v_ProduitsActifs
ORDER BY Reference;
GO

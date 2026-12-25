-- Chapitre 24. Créations / modifications de 4 procédures READ-ONLY.
-- ATTENTION : CREATE OR ALTER remplace le corps des procédures nommées.
-- La seule base modifiée sur son SCHÉMA est LBD_GestionCommerciale.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_ProduitsActifs
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Reference, Libelle, PrixCatalogue
    FROM dbo.Produit WHERE Actif = 1
    ORDER BY Reference;
END;
GO
EXEC dbo.usp_LBD_C24_ProduitsActifs;
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_ProduitParReference
    @Reference nvarchar(30) = N'CLAV-001'
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Reference, Libelle, PrixCatalogue
    FROM dbo.Produit WHERE Reference = @Reference;
END;
GO
EXEC dbo.usp_LBD_C24_ProduitParReference;
EXEC dbo.usp_LBD_C24_ProduitParReference @Reference = N'SOUR-002';
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_CompterActifs
    @Nombre int OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT @Nombre = COUNT(*) FROM dbo.Produit WHERE Actif = 1;
END;
GO
DECLARE @N int;
EXEC dbo.usp_LBD_C24_CompterActifs @Nombre = @N OUTPUT;
SELECT @N AS NombreActifs;
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_TotalCommande
    @Numero nvarchar(30), @Total decimal(12,2) OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SET @Total = NULL;
    IF NOT EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
        RETURN 1;
    SET @Total = (
        SELECT COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0)
        FROM dbo.Commande AS co
        LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
        WHERE co.NumeroCommande = @Numero
    );
    RETURN 0;
END;
GO
DECLARE @Code int, @Montant decimal(12,2);
EXEC @Code = dbo.usp_LBD_C24_TotalCommande
    @Numero = N'COM-001', @Total = @Montant OUTPUT;
SELECT @Code AS Code, @Montant AS Montant;
EXEC @Code = dbo.usp_LBD_C24_TotalCommande
    @Numero = N'COM-INCONNUE-24', @Total = @Montant OUTPUT;
SELECT @Code AS Code, @Montant AS Montant;
GO

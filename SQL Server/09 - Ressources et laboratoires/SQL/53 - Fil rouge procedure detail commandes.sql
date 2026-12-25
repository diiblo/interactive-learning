-- Étape 16. Procédure persistante, lecture seule des données.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_FR16_DetailCommande
    @Numero nvarchar(30), @NombreReferences int OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SET @NombreReferences = 0;
    IF NOT EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
        RETURN 1;
    SELECT @NombreReferences = COUNT(l.ProduitID)
    FROM dbo.Commande AS co
    LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    WHERE co.NumeroCommande = @Numero;
    SELECT co.NumeroCommande, p.Reference, l.Quantite,
           l.PrixUnitaire, l.Quantite * l.PrixUnitaire AS TotalLigne
    FROM dbo.Commande AS co
    INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    INNER JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
    WHERE co.NumeroCommande = @Numero
    ORDER BY p.Reference;
    RETURN 0;
END;
GO
DECLARE @Code int, @N int;
EXEC @Code = dbo.usp_LBD_FR16_DetailCommande
    @Numero = N'COM-001', @NombreReferences = @N OUTPUT;
SELECT N'COM-001' AS Cas, @Code AS Code, @N AS References;
EXEC @Code = dbo.usp_LBD_FR16_DetailCommande
    @Numero = N'COM-002', @NombreReferences = @N OUTPUT;
SELECT N'COM-002' AS Cas, @Code AS Code, @N AS References;
EXEC @Code = dbo.usp_LBD_FR16_DetailCommande
    @Numero = N'COM-INCONNUE-16', @NombreReferences = @N OUTPUT;
SELECT N'ABSENTE' AS Cas, @Code AS Code, @N AS References;
GO

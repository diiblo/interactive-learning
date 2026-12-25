-- CH25. Crée/recrée des fonctions SQL. Aucune modification des données.
-- Préparation : 31, 32 et 33. Exécuter UNIQUEMENT sur LBD_GestionCommerciale.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER FUNCTION dbo.ufn_LBD_C25_TotalLigne
(@Quantite int, @PrixUnitaire decimal(10,2))
RETURNS decimal(19,2)
AS
BEGIN
    DECLARE @Total decimal(19,2);
    SET @Total = CONVERT(decimal(19,2), @Quantite * @PrixUnitaire);
    RETURN @Total;
END;
GO
CREATE OR ALTER FUNCTION dbo.ufn_LBD_C25_LignesCommande
(@Numero nvarchar(30))
RETURNS TABLE
AS
RETURN
(
    SELECT co.NumeroCommande, p.Reference, p.Libelle,
           l.Quantite, l.PrixUnitaire,
           l.Quantite * l.PrixUnitaire AS MontantHistorique
    FROM dbo.Commande AS co
    INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    INNER JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
    WHERE co.NumeroCommande = @Numero
);
GO
CREATE OR ALTER FUNCTION dbo.ufn_LBD_C25_CommandesParStatut
(@Statut nvarchar(20))
RETURNS @Result TABLE
(
    NumeroCommande nvarchar(30) NOT NULL,
    DateCommande date NOT NULL
)
AS
BEGIN
    INSERT INTO @Result (NumeroCommande, DateCommande)
    SELECT NumeroCommande, DateCommande
    FROM dbo.Commande WHERE Statut = @Statut;
    RETURN;
END;
GO
SELECT dbo.ufn_LBD_C25_TotalLigne(2, 39.90) AS MontantTest;
SELECT Reference, MontantHistorique
FROM dbo.ufn_LBD_C25_LignesCommande(N'COM-001') ORDER BY Reference;
SELECT NumeroCommande, DateCommande
FROM dbo.ufn_LBD_C25_CommandesParStatut(N'Confirmee') ORDER BY NumeroCommande;
GO

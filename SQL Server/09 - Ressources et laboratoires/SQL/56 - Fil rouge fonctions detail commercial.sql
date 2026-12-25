-- Jalon 17. Une fonction table réutilisable, sans modification de données.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER FUNCTION dbo.ufn_LBD_FR17_DetailCommande
(@Numero nvarchar(30))
RETURNS TABLE
AS
RETURN
(
    SELECT co.NumeroCommande, co.DateCommande,
           c.Nom AS NomClient, p.Reference, p.Libelle,
           l.Quantite, l.PrixUnitaire,
           CONVERT(decimal(19,2), l.Quantite * l.PrixUnitaire) AS TotalHistoriqueLigne
    FROM dbo.Commande AS co
    JOIN dbo.Client AS c ON c.ClientID = co.ClientID
    JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
    WHERE co.NumeroCommande = @Numero
);
GO
SELECT NumeroCommande, Reference, TotalHistoriqueLigne
FROM dbo.ufn_LBD_FR17_DetailCommande(N'COM-001') ORDER BY Reference;
SELECT NumeroCommande, Reference, TotalHistoriqueLigne
FROM dbo.ufn_LBD_FR17_DetailCommande(N'COM-002') ORDER BY Reference;
SELECT * FROM dbo.ufn_LBD_FR17_DetailCommande(N'COM-INCONNUE-FR17');
GO

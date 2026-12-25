-- Jalon 14, lecture seule. Comparer COM-001, COM-002 et numéro absent.
USE [LBD_GestionCommerciale];
GO
DECLARE @NumeroCommande nvarchar(30) = N'COM-001';
DECLARE @TotalHistorique decimal(12,2);
SELECT co.NumeroCommande, p.Reference, l.Quantite, l.PrixUnitaire
FROM dbo.Commande AS co
INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
INNER JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
WHERE co.NumeroCommande = @NumeroCommande
ORDER BY p.Reference;
SET @TotalHistorique = (
    SELECT SUM(l.Quantite * l.PrixUnitaire)
    FROM dbo.Commande AS co
    INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    WHERE co.NumeroCommande = @NumeroCommande
);
SELECT @NumeroCommande AS Commande, @TotalHistorique AS TotalHistorique;

SET @NumeroCommande = N'COM-002';
SET @TotalHistorique = (
    SELECT SUM(l.Quantite * l.PrixUnitaire)
    FROM dbo.Commande AS co
    INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    WHERE co.NumeroCommande = @NumeroCommande
);
SELECT @NumeroCommande AS Commande, @TotalHistorique AS TotalHistorique;

SET @NumeroCommande = N'COM-INCONNUE-14';
SET @TotalHistorique = (
    SELECT SUM(l.Quantite * l.PrixUnitaire)
    FROM dbo.Commande AS co
    INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    WHERE co.NumeroCommande = @NumeroCommande
);
SELECT @NumeroCommande AS Commande, @TotalHistorique AS TotalHistorique;
GO

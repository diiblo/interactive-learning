-- Jalon 12 : migration DURABLE de dbo.Produit, base laboratoire UNIQUEMENT.
-- Pré-requis : scripts 31 à 33, jalon 11 facultatif pour la commande annulée.
-- Sauvegarder avant toute migration sur une base non jetable.
USE [LBD_GestionCommerciale];
GO
IF COL_LENGTH(N'dbo.Produit', N'StockAlerte') IS NULL
BEGIN
    ALTER TABLE dbo.Produit
    ADD StockAlerte int NOT NULL
        CONSTRAINT DF_Produit_StockAlerte DEFAULT (5) WITH VALUES;
END;
GO
IF NOT EXISTS (
    SELECT 1 FROM sys.check_constraints
    WHERE parent_object_id = OBJECT_ID(N'dbo.Produit')
      AND name = N'CK_Produit_StockAlerte'
)
BEGIN
    ALTER TABLE dbo.Produit WITH CHECK
    ADD CONSTRAINT CK_Produit_StockAlerte
        CHECK (StockAlerte >= 0);
END;
GO
-- GO sépare les lots ; CREATE OR ALTER VIEW commence son lot.
CREATE OR ALTER VIEW dbo.v_CommandesSynthese
AS
SELECT co.NumeroCommande,
       cl.Nom AS NomClient,
       co.Statut,
       COUNT(l.ProduitID) AS ReferencesDifferentes,
       COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0) AS TotalHistorique
FROM dbo.Commande AS co
INNER JOIN dbo.Client AS cl ON cl.ClientID = co.ClientID
LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
GROUP BY co.NumeroCommande, cl.Nom, co.Statut;
GO
-- Recette : 2 commandes historiques inchangées ; la commande annulée est à zéro.
SELECT NumeroCommande, Statut, ReferencesDifferentes, TotalHistorique
FROM dbo.v_CommandesSynthese
WHERE NumeroCommande IN (N'COM-001', N'COM-002', N'COM-FR11-001')
ORDER BY NumeroCommande;
-- Vérifier que la contrainte existe et est activée / vérifiée.
SELECT name, is_disabled, is_not_trusted
FROM sys.check_constraints
WHERE parent_object_id = OBJECT_ID(N'dbo.Produit')
  AND name = N'CK_Produit_StockAlerte';

-- Projet 07 facultatif : commande COM-P07-001 pour Ada.
-- 2 souris (2 x 19,50) + 1 écran (149,00) = 188,00.
-- Utilise UNIQUEMENT LBD_GestionCommerciale et des clés métier uniques.
USE [LBD_GestionCommerciale];
GO
SET XACT_ABORT ON;
BEGIN TRY
    BEGIN TRANSACTION;
    IF NOT EXISTS (
        SELECT 1 FROM dbo.Client WHERE Email = N'ada.martin@example.test'
    ) OR NOT EXISTS (
        SELECT 1 FROM dbo.Produit WHERE Reference = N'SOUR-002'
    ) OR NOT EXISTS (
        SELECT 1 FROM dbo.Produit WHERE Reference = N'ECR-003'
    )
    BEGIN
        ;THROW 50271, N'Données de référence manquantes.', 1;
    END;
    IF EXISTS (
        SELECT 1 FROM dbo.Commande AS co
        INNER JOIN dbo.Client AS c ON c.ClientID = co.ClientID
        WHERE co.NumeroCommande = N'COM-P07-001'
          AND c.Email <> N'ada.martin@example.test'
    )
    BEGIN
        ;THROW 50272, N'Commande déjà affectée à un autre client.', 1;
    END;
    INSERT INTO dbo.Commande (NumeroCommande, ClientID, DateCommande, Statut)
    SELECT N'COM-P07-001', c.ClientID, CONVERT(date,'20260220',112), N'Confirmee'
    FROM dbo.Client AS c
    WHERE c.Email = N'ada.martin@example.test'
      AND NOT EXISTS (
          SELECT 1 FROM dbo.Commande AS co WHERE co.NumeroCommande = N'COM-P07-001'
      );
    INSERT INTO dbo.LigneCommande (CommandeID, ProduitID, Quantite, PrixUnitaire)
    SELECT co.CommandeID, p.ProduitID, v.Qte, v.Prix
    FROM (VALUES
        (N'SOUR-002', 2, CAST(19.50 AS decimal(10,2))),
        (N'ECR-003', 1, CAST(149.00 AS decimal(10,2)))
    ) AS v(Reference, Qte, Prix)
    INNER JOIN dbo.Produit AS p ON p.Reference = v.Reference
    INNER JOIN dbo.Commande AS co ON co.NumeroCommande = N'COM-P07-001'
    WHERE NOT EXISTS (
        SELECT 1 FROM dbo.LigneCommande AS l
        WHERE l.CommandeID = co.CommandeID AND l.ProduitID = p.ProduitID
    );
    IF NOT EXISTS (
        SELECT 1 FROM dbo.Commande AS co
        INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
        WHERE co.NumeroCommande = N'COM-P07-001' AND co.Statut = N'Confirmee'
        GROUP BY co.CommandeID
        HAVING COUNT(*) = 2
           AND SUM(l.Quantite) = 3
           AND SUM(l.Quantite * l.PrixUnitaire) = 188.00
    )
    BEGIN
        ;THROW 50273, N'Panier incomplet : transaction annulée.', 1;
    END;
    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;
GO
SELECT co.NumeroCommande, COUNT(*) AS ReferencesDifferentes,
       SUM(l.Quantite) AS Unites,
       SUM(l.Quantite * l.PrixUnitaire) AS MontantHistorique
FROM dbo.Commande AS co
INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
WHERE co.NumeroCommande = N'COM-P07-001'
GROUP BY co.NumeroCommande;

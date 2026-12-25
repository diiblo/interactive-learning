-- Jalon 13 : COM-FR13-001 (Lina), 1 clavier + 2 souris = 78,90.
-- Lancement sur LBD_GestionCommerciale UNIQUEMENT, après 31 à 33.
-- Enveloppe TRY/CATCH et IF fournie : apprentissage approfondi en partie 4.
-- Le script est rejouable séquentiellement. Il ne modifie pas COM-001/COM-002.
USE [LBD_GestionCommerciale];
GO
SET XACT_ABORT ON;
BEGIN TRY
    BEGIN TRANSACTION;
    IF NOT EXISTS (
        SELECT 1 FROM dbo.Client
        WHERE Email = N'lina.chen@example.test'
    ) OR NOT EXISTS (
        SELECT 1 FROM dbo.Produit
        WHERE Reference = N'CLAV-001'
    ) OR NOT EXISTS (
        SELECT 1 FROM dbo.Produit
        WHERE Reference = N'SOUR-002'
    )
    BEGIN
        ;THROW 50131, N'Parents manquants : exécuter et vérifier le script 33.', 1;
    END;
    -- Refuser de réutiliser un numéro métier portant déjà un autre client.
    IF EXISTS (
        SELECT 1 FROM dbo.Commande AS co
        INNER JOIN dbo.Client AS c ON c.ClientID = co.ClientID
        WHERE co.NumeroCommande = N'COM-FR13-001'
          AND c.Email <> N'lina.chen@example.test'
    )
    BEGIN
        ;THROW 50132, N'Commande existante attribuée à un autre client.', 1;
    END;
    INSERT INTO dbo.Commande (NumeroCommande, ClientID, DateCommande, Statut)
    SELECT N'COM-FR13-001', c.ClientID, CONVERT(date, '20260215', 112), N'Confirmee'
    FROM dbo.Client AS c
    WHERE c.Email = N'lina.chen@example.test'
      AND NOT EXISTS (
          SELECT 1 FROM dbo.Commande AS co
          WHERE co.NumeroCommande = N'COM-FR13-001'
      );
    INSERT INTO dbo.LigneCommande (CommandeID, ProduitID, Quantite, PrixUnitaire)
    SELECT co.CommandeID, p.ProduitID, v.Quantite, v.PrixUnitaire
    FROM (VALUES
        (N'CLAV-001', 1, CAST(39.90 AS decimal(10,2))),
        (N'SOUR-002', 2, CAST(19.50 AS decimal(10,2)))
    ) AS v(Reference, Quantite, PrixUnitaire)
    INNER JOIN dbo.Produit AS p ON p.Reference = v.Reference
    INNER JOIN dbo.Commande AS co ON co.NumeroCommande = N'COM-FR13-001'
    WHERE NOT EXISTS (
        SELECT 1 FROM dbo.LigneCommande AS l
        WHERE l.CommandeID = co.CommandeID AND l.ProduitID = p.ProduitID
    );
    -- Le contrat exige exactement deux références et le montant connu.
    IF NOT EXISTS (
        SELECT 1
        FROM dbo.Commande AS co
        INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
        WHERE co.NumeroCommande = N'COM-FR13-001'
          AND co.Statut = N'Confirmee'
        GROUP BY co.CommandeID
        HAVING COUNT(*) = 2
           AND SUM(l.Quantite) = 3
           AND SUM(l.Quantite * l.PrixUnitaire) = 78.90
    )
    BEGIN
        ;THROW 50133, N'Commande incomplète ou total incorrect : aucun COMMIT.', 1;
    END;
    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;
GO
SELECT co.NumeroCommande, c.Nom, co.Statut,
       COUNT(l.ProduitID) AS ReferencesDifferententes,
       SUM(l.Quantite) AS Unites,
       SUM(l.Quantite * l.PrixUnitaire) AS TotalHistorique
FROM dbo.Commande AS co
INNER JOIN dbo.Client AS c ON c.ClientID = co.ClientID
INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
WHERE co.NumeroCommande = N'COM-FR13-001'
GROUP BY co.NumeroCommande, c.Nom, co.Statut;

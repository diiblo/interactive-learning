-- Jalon 11 : commande de test identifiable. Ne jamais modifier COM-001 / COM-002.
-- Prérequis scripts 31 à 33. Ecrit seulement dans LBD_GestionCommerciale.
-- Rejouable séquentiellement : après exécution, la commande test est annulée
-- et n'a plus de ligne. Les inserts de préparation sont intentionnels.
USE [LBD_GestionCommerciale];
GO
SELECT NumeroCommande, Statut FROM dbo.Commande
WHERE NumeroCommande IN (N'COM-001', N'COM-002', N'COM-FR11-001');
-- Préparer un nouveau dossier de commande de test, si absent.
INSERT INTO dbo.Commande (NumeroCommande, ClientID, DateCommande, Statut)
SELECT N'COM-FR11-001', c.ClientID, CONVERT(date, '20260201', 112), N'Brouillon'
FROM dbo.Client AS c
WHERE c.Email = N'ada.martin@example.test'
AND NOT EXISTS (
    SELECT 1 FROM dbo.Commande AS co
    WHERE co.NumeroCommande = N'COM-FR11-001'
);
-- La ligne sert à montrer une suppression contrôlée d'enfant.
INSERT INTO dbo.LigneCommande (CommandeID, ProduitID, Quantite, PrixUnitaire)
SELECT co.CommandeID, p.ProduitID, 1, CAST(39.90 AS decimal(10,2))
FROM dbo.Commande AS co
INNER JOIN dbo.Produit AS p ON p.Reference = N'CLAV-001'
WHERE co.NumeroCommande = N'COM-FR11-001'
  AND NOT EXISTS (
    SELECT 1 FROM dbo.LigneCommande AS l
    WHERE l.CommandeID = co.CommandeID
      AND l.ProduitID = p.ProduitID
  );
-- Annuler le document test ; conserver son en-tête pour l'audit.
UPDATE dbo.Commande
SET Statut = N'Annulee'
OUTPUT DELETED.NumeroCommande, DELETED.Statut AS Avant, INSERTED.Statut AS Apres
WHERE NumeroCommande = N'COM-FR11-001'
  AND Statut <> N'Annulee';
-- Retirer la ligne de cette commande TEST seulement, pas les commandes historiques.
DELETE l
OUTPUT DELETED.CommandeID, DELETED.ProduitID
FROM dbo.LigneCommande AS l
INNER JOIN dbo.Commande AS co ON co.CommandeID = l.CommandeID
WHERE co.NumeroCommande = N'COM-FR11-001';
-- Recette : en-tête Annulee et zéro ligne ; référence COM-001 intacte.
SELECT co.NumeroCommande, co.Statut, COUNT(l.ProduitID) AS Lignes
FROM dbo.Commande AS co
LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
WHERE co.NumeroCommande IN (N'COM-FR11-001', N'COM-001', N'COM-002')
GROUP BY co.NumeroCommande, co.Statut
ORDER BY co.NumeroCommande;

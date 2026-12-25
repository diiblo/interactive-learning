-- Chapitre 23. Les instructions IF ne modifient aucune donnée.
USE [LBD_GestionCommerciale];
GO
DECLARE @Numero nvarchar(30) = N'COM-001';
DECLARE @Statut nvarchar(20);
IF NOT EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
BEGIN
    SELECT N'Commande inconnue' AS Diagnostic;
END
ELSE
BEGIN
    SET @Statut = (SELECT Statut FROM dbo.Commande WHERE NumeroCommande = @Numero);
    IF @Statut = N'Confirmee'
    BEGIN
        SELECT N'Confirmée' AS Diagnostic,
               COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0) AS TotalHistorique
        FROM dbo.Commande AS co
        LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
        WHERE co.NumeroCommande = @Numero;
    END
    ELSE
        SELECT N'Non confirmée' AS Diagnostic;
END;
GO
-- Trois états possibles d'un paramètre.
DECLARE @Seuil decimal(10,2) = NULL;
IF @Seuil IS NULL SELECT N'Absent' AS Diagnostic;
ELSE IF @Seuil >= 20 SELECT N'Accepté' AS Diagnostic;
ELSE SELECT N'Insuffisant' AS Diagnostic;
SET @Seuil = 10.00;
IF @Seuil IS NULL SELECT N'Absent' AS Diagnostic;
ELSE IF @Seuil >= 20 SELECT N'Accepté' AS Diagnostic;
ELSE SELECT N'Insuffisant' AS Diagnostic;
SET @Seuil = 30.00;
IF @Seuil IS NULL SELECT N'Absent' AS Diagnostic;
ELSE IF @Seuil >= 20 SELECT N'Accepté' AS Diagnostic;
ELSE SELECT N'Insuffisant' AS Diagnostic;
GO

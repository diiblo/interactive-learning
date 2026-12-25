-- Jalon 15 : valider sans modifier aucune commande.
-- COM-FR11-001 dépend du jalon 11 et peut être absent. Cela est prévu.
USE [LBD_GestionCommerciale];
GO
DECLARE @Numero nvarchar(30) = N'COM-001';
-- Cas nominal.
IF NOT EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
    SELECT N'Commande inconnue' AS Diagnostic;
ELSE IF EXISTS (SELECT 1 FROM dbo.Commande
                WHERE NumeroCommande = @Numero AND Statut <> N'Confirmee')
    SELECT N'Commande non confirmée' AS Diagnostic;
ELSE
    SELECT N'Commande confirmée' AS Diagnostic,
           COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0) AS Total
    FROM dbo.Commande AS co
    LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    WHERE co.NumeroCommande = @Numero;

-- Cas absent.
SET @Numero = N'COM-INCONNUE-15';
IF NOT EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
    SELECT N'Commande inconnue' AS Diagnostic;
ELSE
    SELECT N'Présente' AS Diagnostic;

-- Cas optionnel : commande annulée créée à l'étape 11.
SET @Numero = N'COM-FR11-001';
IF NOT EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
    SELECT N'Commande test non créée, cas facultatif non applicable' AS Diagnostic;
ELSE IF EXISTS (SELECT 1 FROM dbo.Commande
                WHERE NumeroCommande = @Numero AND Statut <> N'Confirmee')
    SELECT N'Commande non confirmée' AS Diagnostic;
ELSE
    SELECT N'Commande confirmée (état local à vérifier)' AS Diagnostic;
GO

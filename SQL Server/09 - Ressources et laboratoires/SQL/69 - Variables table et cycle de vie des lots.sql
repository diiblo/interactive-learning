-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

USE [LBD_GestionCommerciale];
GO
DECLARE @C29_Commandes TABLE
(NumeroCommande nvarchar(30) NOT NULL PRIMARY KEY, Montant decimal(18,2) NOT NULL);
INSERT INTO @C29_Commandes (NumeroCommande, Montant)
SELECT c.NumeroCommande, SUM(l.Quantite*l.PrixUnitaire)
FROM dbo.Commande AS c JOIN dbo.LigneCommande AS l ON l.CommandeID=c.CommandeID
GROUP BY c.NumeroCommande;
SELECT NumeroCommande, Montant FROM @C29_Commandes ORDER BY NumeroCommande;
-- Ne pas insérer GO entre DECLARE et le SELECT précédent.
GO
-- Démonstration facultative : une #temp survit à GO au sein de cette connexion.
CREATE TABLE #LBD_C29_Portee (Valeur int NOT NULL);
INSERT INTO #LBD_C29_Portee (Valeur) VALUES (29);
GO
SELECT Valeur FROM #LBD_C29_Portee; -- 29
DROP TABLE #LBD_C29_Portee;

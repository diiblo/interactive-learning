-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'tempdb..#LBD_P10_Commandes') IS NOT NULL DROP TABLE #LBD_P10_Commandes;
SELECT c.NumeroCommande,c.DateCommande,c.Statut, SUM(l.Quantite*l.PrixUnitaire) AS Montant
INTO #LBD_P10_Commandes
FROM dbo.Commande AS c JOIN dbo.LigneCommande AS l ON l.CommandeID=c.CommandeID
GROUP BY c.NumeroCommande,c.DateCommande,c.Statut;
CREATE UNIQUE CLUSTERED INDEX IX_LBD_P10_Numero ON #LBD_P10_Commandes(NumeroCommande);
SELECT NumeroCommande,DateCommande,Statut,Montant
FROM #LBD_P10_Commandes ORDER BY DateCommande,NumeroCommande;
SELECT Statut,COUNT(*) AS Nb,SUM(Montant) AS Total
FROM #LBD_P10_Commandes GROUP BY Statut ORDER BY Statut;
SELECT NumeroCommande,Montant FROM #LBD_P10_Commandes
WHERE Montant >= 100 ORDER BY Montant DESC,NumeroCommande;
DROP TABLE #LBD_P10_Commandes;

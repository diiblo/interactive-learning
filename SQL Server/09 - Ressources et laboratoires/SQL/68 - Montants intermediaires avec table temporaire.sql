-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'tempdb..#LBD_C29_Montants') IS NOT NULL DROP TABLE #LBD_C29_Montants;
SELECT c.NumeroCommande, SUM(l.Quantite*l.PrixUnitaire) AS Montant
INTO #LBD_C29_Montants
FROM dbo.Commande AS c INNER JOIN dbo.LigneCommande AS l ON l.CommandeID=c.CommandeID
GROUP BY c.NumeroCommande;
SELECT NumeroCommande, Montant FROM #LBD_C29_Montants ORDER BY NumeroCommande;
SELECT NumeroCommande, Montant FROM #LBD_C29_Montants
WHERE Montant >= 100 ORDER BY Montant DESC, NumeroCommande;
DROP TABLE #LBD_C29_Montants;
-- Aucun DML sur les tables permanentes.

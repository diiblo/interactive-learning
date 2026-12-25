-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'tempdb..#LBD_FR21_Montants') IS NOT NULL DROP TABLE #LBD_FR21_Montants;
SELECT c.NumeroCommande, c.Statut, SUM(l.Quantite*l.PrixUnitaire) AS Montant
INTO #LBD_FR21_Montants
FROM dbo.Commande AS c
JOIN dbo.LigneCommande AS l ON l.CommandeID=c.CommandeID
GROUP BY c.NumeroCommande,c.Statut;
-- Première sortie : contrôle des montants.
SELECT NumeroCommande,Statut,Montant FROM #LBD_FR21_Montants ORDER BY NumeroCommande;
-- Deuxième sortie : synthèse métier par statut.
SELECT Statut, COUNT(*) AS CommandesAvecLigne, SUM(Montant) AS MontantTotal
FROM #LBD_FR21_Montants GROUP BY Statut ORDER BY Statut;
-- Troisième sortie : anomalies (dans le laboratoire de départ, aucune).
SELECT NumeroCommande,Montant FROM #LBD_FR21_Montants WHERE Montant < 0 ORDER BY NumeroCommande;
DROP TABLE #LBD_FR21_Montants;

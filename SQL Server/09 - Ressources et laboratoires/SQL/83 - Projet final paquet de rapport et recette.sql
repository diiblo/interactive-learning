-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

-- Livrable final : vue et procédure en lecture seule du laboratoire.
-- Préparation : scripts 31-33 ; pour la recette d'import, 80-81 également.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER VIEW dbo.vw_LBD_Final_Commandes
AS
 SELECT c.NumeroCommande,c.DateCommande,c.Statut,cl.Email AS EmailClient,
        SUM(l.Quantite*l.PrixUnitaire) AS Montant
 FROM dbo.Commande AS c
 JOIN dbo.Client AS cl ON cl.ClientID=c.ClientID
 JOIN dbo.LigneCommande AS l ON l.CommandeID=c.CommandeID
 GROUP BY c.NumeroCommande,c.DateCommande,c.Statut,cl.Email;
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_Final_RapportCommande
 @Statut nvarchar(20)=N'Confirmee',@Minimum decimal(10,2)=0
AS
BEGIN
 SET NOCOUNT ON;
 IF @Statut IS NULL OR @Statut NOT IN(N'Brouillon',N'Confirmee',N'Annulee')
    THROW 50330,N'Statut invalide.',1;
 IF @Minimum IS NULL OR @Minimum<0
    THROW 50331,N'Seuil invalide.',1;
 SELECT NumeroCommande,DateCommande,Statut,EmailClient,Montant
 FROM dbo.vw_LBD_Final_Commandes
 WHERE Statut=@Statut AND Montant>=@Minimum
 ORDER BY DateCommande,NumeroCommande;
END;
GO
-- Recette positive (ne change aucune donnée).
EXEC dbo.usp_LBD_Final_RapportCommande @Statut=N'Confirmee',@Minimum=0;
SELECT COUNT(*) AS CommandesAvecLigne FROM dbo.vw_LBD_Final_Commandes;
-- Tests négatifs à exécuter volontairement séparément dans SSMS :
-- EXEC dbo.usp_LBD_Final_RapportCommande @Statut=N'Invalide'; -- attendu : 50330
-- EXEC dbo.usp_LBD_Final_RapportCommande @Minimum=-1; -- attendu : 50331

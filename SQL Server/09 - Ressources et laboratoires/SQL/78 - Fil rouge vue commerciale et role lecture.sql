-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

-- Action durable dans le laboratoire : vue, role, utilisateur WITHOUT LOGIN.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER VIEW dbo.vw_LBD_FR23_CatalogueActif
AS
 SELECT Reference,Libelle,PrixCatalogue
 FROM dbo.Produit WHERE Actif=1;
GO
IF DATABASE_PRINCIPAL_ID(N'LBD_FR23_Consultation') IS NULL
 CREATE ROLE [LBD_FR23_Consultation] AUTHORIZATION [dbo];
IF USER_ID(N'LBD_FR23_Lecteur') IS NULL
 CREATE USER [LBD_FR23_Lecteur] WITHOUT LOGIN;
GO
IF NOT EXISTS(SELECT 1 FROM sys.database_role_members
 WHERE role_principal_id=DATABASE_PRINCIPAL_ID(N'LBD_FR23_Consultation')
 AND member_principal_id=USER_ID(N'LBD_FR23_Lecteur'))
 ALTER ROLE [LBD_FR23_Consultation] ADD MEMBER [LBD_FR23_Lecteur];
GRANT SELECT ON OBJECT::dbo.vw_LBD_FR23_CatalogueActif TO [LBD_FR23_Consultation];
-- Aucun GRANT sur dbo.Produit : l'objet exposé est la vue.
SELECT Reference,Libelle,PrixCatalogue FROM dbo.vw_LBD_FR23_CatalogueActif ORDER BY Reference;
SELECT permission_name,state_desc FROM sys.database_permissions
 WHERE major_id=OBJECT_ID(N'dbo.vw_LBD_FR23_CatalogueActif')
 AND grantee_principal_id=DATABASE_PRINCIPAL_ID(N'LBD_FR23_Consultation');

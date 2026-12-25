-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

-- Opérations durables limitées à la base de laboratoire : Ex31_, rôle et utilisateur WITHOUT LOGIN.
-- Nécessite des permissions CREATE USER / CREATE ROLE / ALTER ROLE / GRANT.
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex31_Rapport',N'U') IS NULL
BEGIN
 CREATE TABLE dbo.Ex31_Rapport
 (Reference nvarchar(20) NOT NULL CONSTRAINT PK_Ex31_Rapport PRIMARY KEY,
  Libelle nvarchar(100) NOT NULL);
END;
IF NOT EXISTS (SELECT 1 FROM dbo.Ex31_Rapport WHERE Reference=N'DEMO-31')
    INSERT INTO dbo.Ex31_Rapport(Reference,Libelle) VALUES(N'DEMO-31',N'Rapport fictif de lecture');
IF USER_ID(N'LBD_LecteurDemo') IS NULL
    CREATE USER [LBD_LecteurDemo] WITHOUT LOGIN;
IF DATABASE_PRINCIPAL_ID(N'LBD_RoleLecture') IS NULL
    CREATE ROLE [LBD_RoleLecture] AUTHORIZATION [dbo];
GO
IF NOT EXISTS (
 SELECT 1 FROM sys.database_role_members
 WHERE role_principal_id=DATABASE_PRINCIPAL_ID(N'LBD_RoleLecture')
 AND member_principal_id=USER_ID(N'LBD_LecteurDemo'))
 ALTER ROLE [LBD_RoleLecture] ADD MEMBER [LBD_LecteurDemo];
GRANT SELECT ON OBJECT::dbo.Ex31_Rapport TO [LBD_RoleLecture];
DENY INSERT ON OBJECT::dbo.Ex31_Rapport TO [LBD_RoleLecture];
SELECT pr.name,pe.permission_name,pe.state_desc
FROM sys.database_permissions AS pe JOIN sys.database_principals AS pr
ON pr.principal_id=pe.grantee_principal_id
WHERE pr.name=N'LBD_RoleLecture' AND pe.major_id=OBJECT_ID(N'dbo.Ex31_Rapport');

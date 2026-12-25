-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

USE [LBD_GestionCommerciale];
GO
SELECT r.name AS RoleNom, u.name AS Utilisateur
FROM sys.database_role_members AS rm
JOIN sys.database_principals AS r ON r.principal_id=rm.role_principal_id
JOIN sys.database_principals AS u ON u.principal_id=rm.member_principal_id
WHERE r.name=N'LBD_RoleLecture';
SELECT pe.permission_name, pe.state_desc
FROM sys.database_permissions AS pe
WHERE pe.grantee_principal_id=DATABASE_PRINCIPAL_ID(N'LBD_RoleLecture')
AND pe.major_id=OBJECT_ID(N'dbo.Ex31_Rapport');
-- Optionnel sous supervision : la connexion doit être autorisée à EXECUTE AS USER.
-- L'impersonation est volontairement laissée dans le chapitre 31 pour validation surveillée.

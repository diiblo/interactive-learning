-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

USE [LBD_GestionCommerciale];
GO
SELECT r.name AS RoleNom,m.name AS Membre
FROM sys.database_role_members AS rm
JOIN sys.database_principals AS r ON r.principal_id=rm.role_principal_id
JOIN sys.database_principals AS m ON m.principal_id=rm.member_principal_id
WHERE r.name IN(N'LBD_RoleLecture',N'LBD_FR23_Consultation');
SELECT USER_NAME() AS UtilisateurCourant,DB_NAME() AS BaseCourante;
SELECT p.name AS Principal,pe.permission_name,pe.state_desc,
       OBJECT_SCHEMA_NAME(pe.major_id) AS SchemaObjet, OBJECT_NAME(pe.major_id) AS Objet
FROM sys.database_permissions AS pe
JOIN sys.database_principals AS p ON p.principal_id=pe.grantee_principal_id
WHERE p.name IN(N'LBD_RoleLecture',N'LBD_FR23_Consultation')
ORDER BY Principal,Objet,permission_name;
-- Aucun compte serveur et aucun mot de passe créé.

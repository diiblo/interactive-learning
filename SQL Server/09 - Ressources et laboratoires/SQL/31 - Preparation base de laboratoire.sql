-- SQL Server Learning by Doing — Chapitre 17
-- Exécuter UNIQUEMENT sur une instance de laboratoire AUTORISÉE.
-- Ne détruit ni ne modifie AdventureWorks2025.
-- Si une base de ce nom existe déjà et ne t'appartient pas : ARRETER.
USE [master];
GO
IF DB_ID(N'LBD_GestionCommerciale') IS NULL
BEGIN
    CREATE DATABASE [LBD_GestionCommerciale];
END;
GO
USE [LBD_GestionCommerciale];
GO
SELECT DB_NAME() AS BaseActive;
GO

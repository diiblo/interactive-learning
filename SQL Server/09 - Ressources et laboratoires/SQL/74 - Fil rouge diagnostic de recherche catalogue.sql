-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex30_ProduitPerf',N'U') IS NULL
 THROW 50301,N'Exécute le script 72 avant le jalon 22.',1;
SET STATISTICS IO ON;
SELECT CodeProduit,PrixCatalogue
FROM dbo.Ex30_ProduitPerf WHERE CodeProduit LIKE N'PERF-01%' ORDER BY CodeProduit;
SELECT CodeProduit,PrixCatalogue
FROM dbo.Ex30_ProduitPerf WHERE LEFT(CodeProduit,7)=N'PERF-01' ORDER BY CodeProduit;
SET STATISTICS IO OFF;
SELECT actual_state_desc,desired_state_desc FROM sys.database_query_store_options;
-- Consigner les lectures logiques dans le rapport du jalon : variables selon l'instance.

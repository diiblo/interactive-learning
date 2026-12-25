-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex30_ProduitPerf',N'U') IS NULL
 THROW 50302,N'Préparer les données via 72.',1;
SET STATISTICS IO ON;
SELECT CodeProduit FROM dbo.Ex30_ProduitPerf WHERE CodeProduit=N'PERF-01000';
SELECT CodeProduit FROM dbo.Ex30_ProduitPerf WHERE CodeProduit LIKE N'PERF-01%';
SELECT CodeProduit FROM dbo.Ex30_ProduitPerf WHERE LEFT(CodeProduit,7)=N'PERF-01';
SET STATISTICS IO OFF;
SELECT COUNT(*) AS Total FROM dbo.Ex30_ProduitPerf;
-- À documenter : plan réel, lectures et répétition 3 fois pour chacun.

-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

-- Action durable : création d'une table Ex30_ exclusivement dans le laboratoire.
-- Aucune suppression / purge des tables métier.
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex30_ProduitPerf',N'U') IS NULL
BEGIN
 CREATE TABLE dbo.Ex30_ProduitPerf
 (ProduitTestID int IDENTITY(1,1) NOT NULL CONSTRAINT PK_Ex30_ProduitPerf PRIMARY KEY,
  CodeProduit nvarchar(20) NOT NULL CONSTRAINT UQ_Ex30_Code UNIQUE,
  PrixCatalogue decimal(10,2) NOT NULL);
END;
GO
-- Insère le jeu initial SEULEMENT lorsque la table est totalement vide.
IF NOT EXISTS (SELECT 1 FROM dbo.Ex30_ProduitPerf)
BEGIN
 ;WITH N AS (
   SELECT TOP (2000) ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS n
   FROM sys.all_objects AS a CROSS JOIN sys.all_objects AS b
 )
 INSERT INTO dbo.Ex30_ProduitPerf (CodeProduit,PrixCatalogue)
 SELECT N'PERF-'+RIGHT(N'00000'+CONVERT(nvarchar(5),n),5),
        CONVERT(decimal(10,2), (n%200)+0.99)
 FROM N;
END;
SELECT COUNT(*) AS Nb,MIN(CodeProduit) AS Debut,MAX(CodeProduit) AS Fin
FROM dbo.Ex30_ProduitPerf;
-- 2 000 lignes seulement sur une table initialement vide ; l'état a pu évoluer ensuite.

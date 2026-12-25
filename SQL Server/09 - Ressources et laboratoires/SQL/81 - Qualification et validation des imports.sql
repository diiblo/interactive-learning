-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

-- Action durable limitée à Ex32_ProduitValide. Jamais d'INSERT dans dbo.Produit.
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex32_ImportProduit',N'U') IS NULL
 THROW 50320,N'Exécute le script 80.',1;
IF OBJECT_ID(N'dbo.Ex32_ProduitValide',N'U') IS NULL
 CREATE TABLE dbo.Ex32_ProduitValide
 (Reference nvarchar(30) NOT NULL CONSTRAINT PK_Ex32_ProduitValide PRIMARY KEY,
  Libelle nvarchar(120) NOT NULL, PrixCatalogue decimal(10,2) NOT NULL
  CONSTRAINT CK_Ex32_Prix CHECK(PrixCatalogue>=0));
;WITH P AS (
 SELECT Reference,Libelle,TRY_CONVERT(decimal(10,2),PrixTexte) AS Prix
 FROM dbo.Ex32_ImportProduit
), C AS (
 SELECT *,COUNT(*) OVER(PARTITION BY Reference) AS Nb FROM P
)
INSERT INTO dbo.Ex32_ProduitValide(Reference,Libelle,PrixCatalogue)
SELECT Reference,Libelle,Prix FROM C AS c
WHERE c.Prix>=0 AND c.Nb=1
AND NOT EXISTS(SELECT 1 FROM dbo.Ex32_ProduitValide AS d WHERE d.Reference=c.Reference);
SELECT Reference,Libelle,PrixCatalogue
FROM dbo.Ex32_ProduitValide ORDER BY Reference;

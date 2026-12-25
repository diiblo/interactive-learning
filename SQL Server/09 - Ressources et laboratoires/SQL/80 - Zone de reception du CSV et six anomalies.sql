-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

-- Action durable limitée à Ex32_ImportProduit, table de staging isolée.
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex32_ImportProduit',N'U') IS NULL
BEGIN
 CREATE TABLE dbo.Ex32_ImportProduit
 (ImportID int IDENTITY(1,1) NOT NULL CONSTRAINT PK_Ex32_ImportProduit PRIMARY KEY,
  Reference nvarchar(30) NOT NULL,Libelle nvarchar(120) NOT NULL,PrixTexte nvarchar(40) NOT NULL);
END;
-- Jeu initial importé une seule fois si la table est vide.
IF NOT EXISTS(SELECT 1 FROM dbo.Ex32_ImportProduit)
BEGIN
 INSERT INTO dbo.Ex32_ImportProduit(Reference,Libelle,PrixTexte)
 VALUES(N'IMP-001',N'Clavier importé',N'39.90'),
       (N'IMP-002',N'Souris partenaire A',N'19.50'),
       (N'IMP-002',N'Souris partenaire B',N'18.00'),
       (N'IMP-003',N'Produit illisible',N'abc'),
       (N'IMP-004',N'Prix incohérent',N'-5.00'),
       (N'IMP-005',N'Ecran importé',N'149.00');
END;
SELECT ImportID,Reference,Libelle,PrixTexte
FROM dbo.Ex32_ImportProduit ORDER BY ImportID;

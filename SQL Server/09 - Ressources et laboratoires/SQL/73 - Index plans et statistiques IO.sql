-- CORRECTIF V12.1 — comparaison valide sur PrixCatalogue ; CodeProduit est DÉJÀ indexé
-- par la contrainte UNIQUE UQ_Ex30_Code du script 72.
-- Objectif : relever et comparer les lectures AVANT et APRÈS un index propre sur PrixCatalogue.
-- Mesurer avec un plan réel (Ctrl+M dans SSMS) et dans l'onglet Messages.
-- Si IX_Ex30_PrixCatalogue existe déjà, la comparaison initiale n'est PAS valable.
-- Un protocole toujours reproductible sur #temp est fourni dans le kit de recette.
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex30_ProduitPerf', N'U') IS NULL
    THROW 50300, N'Exécuter le script 72 avant celui-ci.', 1;
GO
-- Inventaire : index PK + UNIQUE présents avant toute intervention.
SELECT name, type_desc, is_unique, is_unique_constraint
FROM sys.indexes
WHERE object_id = OBJECT_ID(N'dbo.Ex30_ProduitPerf')
ORDER BY index_id;

IF EXISTS (SELECT 1 FROM sys.indexes
           WHERE object_id = OBJECT_ID(N'dbo.Ex30_ProduitPerf')
             AND name = N'IX_Ex30_PrixCatalogue')
    PRINT N'ATTENTION : index déjà présent. Pas de vrai protocole avant/après sur cette table.';
ELSE
    PRINT N'Index prix absent : mesurer le cas initial avant la création.';

-- Avant l'ajout du nouvel index, seulement s'il n'existe pas déjà.
IF NOT EXISTS (SELECT 1 FROM sys.indexes
               WHERE object_id = OBJECT_ID(N'dbo.Ex30_ProduitPerf')
                 AND name = N'IX_Ex30_PrixCatalogue')
BEGIN
    SET STATISTICS IO ON;
    SELECT CodeProduit, PrixCatalogue
    FROM dbo.Ex30_ProduitPerf
    WHERE PrixCatalogue BETWEEN 20.99 AND 25.99
    ORDER BY CodeProduit;
    SET STATISTICS IO OFF;
END;
GO
-- Index ajouté uniquement au bac d'essai, et seulement s'il manque.
IF NOT EXISTS (SELECT 1 FROM sys.indexes
               WHERE object_id = OBJECT_ID(N'dbo.Ex30_ProduitPerf')
                 AND name = N'IX_Ex30_PrixCatalogue')
BEGIN
    CREATE NONCLUSTERED INDEX IX_Ex30_PrixCatalogue
    ON dbo.Ex30_ProduitPerf(PrixCatalogue) INCLUDE(CodeProduit);
END;
GO
-- Après l'ajout : exactement la même requête et la même projection.
SET STATISTICS IO ON;
SELECT CodeProduit, PrixCatalogue
FROM dbo.Ex30_ProduitPerf
WHERE PrixCatalogue BETWEEN 20.99 AND 25.99
ORDER BY CodeProduit;
SET STATISTICS IO OFF;

-- Comparaison séparée de deux prédicats portant sur des codes déjà indexés :
SET STATISTICS IO ON;
SELECT CodeProduit FROM dbo.Ex30_ProduitPerf WHERE CodeProduit LIKE N'PERF-01%';
SELECT CodeProduit FROM dbo.Ex30_ProduitPerf WHERE LEFT(CodeProduit, 7) = N'PERF-01';
SET STATISTICS IO OFF;
SELECT name, type_desc, is_unique FROM sys.indexes
WHERE object_id = OBJECT_ID(N'dbo.Ex30_ProduitPerf') ORDER BY index_id;

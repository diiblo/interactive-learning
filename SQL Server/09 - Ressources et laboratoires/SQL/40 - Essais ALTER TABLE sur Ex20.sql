-- Chapitre 20 : bac indépendant. ATTENTION : réinitialise les lignes de Ex20_Article.
-- Le schéma ajouté par ALTER TABLE est conservé lors des relances.
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex20_Article', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Ex20_Article (
        ArticleID int IDENTITY(1,1) NOT NULL PRIMARY KEY,
        Reference nvarchar(30) NOT NULL UNIQUE,
        Libelle nvarchar(100) NOT NULL
    );
END;
GO
DELETE FROM dbo.Ex20_Article;
INSERT INTO dbo.Ex20_Article (Reference, Libelle)
VALUES (N'EX20-CLAV', N'Clavier test'),
       (N'EX20-SOUR', N'Souris test'),
       (N'EX20-ECR', N'Ecran test');
GO
IF COL_LENGTH(N'dbo.Ex20_Article', N'StockAlerte') IS NULL
BEGIN
    ALTER TABLE dbo.Ex20_Article
    ADD StockAlerte int NOT NULL
        CONSTRAINT DF_Ex20_StockAlerte DEFAULT (5) WITH VALUES;
END;
GO
IF NOT EXISTS (
    SELECT 1 FROM sys.check_constraints
    WHERE parent_object_id = OBJECT_ID(N'dbo.Ex20_Article')
      AND name = N'CK_Ex20_StockAlerte'
)
BEGIN
    ALTER TABLE dbo.Ex20_Article WITH CHECK
    ADD CONSTRAINT CK_Ex20_StockAlerte
        CHECK (StockAlerte >= 0);
END;
GO
SELECT Reference, StockAlerte
FROM dbo.Ex20_Article ORDER BY Reference;

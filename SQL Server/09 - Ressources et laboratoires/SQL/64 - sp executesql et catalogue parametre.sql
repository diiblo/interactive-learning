-- CH28. Crée une procédure de lecture avec valeurs paramétrées et tri validé.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C28_CatalogueTrie
    @Minimum decimal(10,2) = 0,
    @Colonne sysname = N'Reference',
    @Sens nvarchar(4) = N'ASC'
AS
BEGIN
    SET NOCOUNT ON;
    IF @Minimum IS NULL OR @Minimum < 0
        THROW 50282, N'Prix minimum invalide.', 1;
    IF @Colonne IS NULL OR @Colonne NOT IN (N'Reference', N'Libelle', N'PrixCatalogue')
        THROW 50283, N'Colonne inconnue.', 1;
    IF @Sens IS NULL OR @Sens NOT IN (N'ASC', N'DESC')
        THROW 50284, N'Sens inconnu.', 1;
    DECLARE @Sql nvarchar(max) =
        N'SELECT Reference, Libelle, PrixCatalogue FROM dbo.Produit
          WHERE PrixCatalogue >= @Valeur ORDER BY '
        + QUOTENAME(@Colonne) + N' ' + @Sens + N', Reference ASC;';
    EXEC sys.sp_executesql @stmt=@Sql,
        @params=N'@Valeur decimal(10,2)', @Valeur=@Minimum;
END;
GO
EXEC dbo.usp_LBD_C28_CatalogueTrie @Minimum=20.00,
    @Colonne=N'PrixCatalogue', @Sens=N'DESC';
GO
DECLARE @Ref nvarchar(30)=N'CLAV-001';
DECLARE @Texte nvarchar(max)=N'SELECT Reference, Libelle FROM dbo.Produit WHERE Reference=@Reference;';
EXEC sys.sp_executesql @stmt=@Texte,
    @params=N'@Reference nvarchar(30)', @Reference=@Ref;

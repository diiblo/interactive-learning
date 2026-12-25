-- Jalon 20. Un SELECT dynamique dans une procédure contrôlée.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_FR20_Catalogue
    @Actifs bit = 1,
    @Minimum decimal(10,2) = 0,
    @Tri sysname = N'Reference',
    @Sens nvarchar(4) = N'ASC'
AS
BEGIN
    SET NOCOUNT ON;
    IF @Actifs IS NULL OR @Minimum IS NULL OR @Minimum < 0
        THROW 50291, N'Filtres invalides.', 1;
    IF @Tri IS NULL OR @Tri NOT IN (N'Reference', N'Libelle', N'PrixCatalogue')
        THROW 50292, N'Tri non autorise.', 1;
    IF @Sens IS NULL OR @Sens NOT IN (N'ASC', N'DESC')
        THROW 50293, N'Sens non autorise.', 1;
    DECLARE @Sql nvarchar(max) = N'
      SELECT Reference, Libelle, PrixCatalogue, Actif
      FROM dbo.Produit
      WHERE Actif = @PActifs AND PrixCatalogue >= @PMinimum
      ORDER BY ' + QUOTENAME(@Tri) + N' ' + @Sens + N', Reference ASC;';
    EXEC sys.sp_executesql @stmt=@Sql,
        @params=N'@PActifs bit, @PMinimum decimal(10,2)',
        @PActifs=@Actifs, @PMinimum=@Minimum;
END;
GO
EXEC dbo.usp_LBD_FR20_Catalogue @Actifs=1, @Minimum=20,
    @Tri=N'PrixCatalogue', @Sens=N'DESC';
GO

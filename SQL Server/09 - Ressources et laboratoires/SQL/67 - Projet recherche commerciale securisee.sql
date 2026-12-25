-- Projet 09 facultatif. Recherche littérale par préfixe de référence.
-- Le prefixe de recherche reste une valeur, pas un motif LIKE injectable.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_P09_Recherche
    @Prefixe nvarchar(30) = N'',
    @PrixMinimum decimal(10,2) = 0,
    @Tri sysname = N'Reference',
    @Sens nvarchar(4) = N'ASC'
AS
BEGIN
    SET NOCOUNT ON;
    IF @Prefixe IS NULL OR @PrixMinimum IS NULL OR @PrixMinimum < 0
        THROW 50295, N'Filtres invalides.', 1;
    IF @Tri IS NULL OR @Tri NOT IN (N'Reference',N'Libelle',N'PrixCatalogue')
        THROW 50296, N'Colonne interdite.', 1;
    IF @Sens IS NULL OR @Sens NOT IN (N'ASC',N'DESC')
        THROW 50297, N'Sens interdit.', 1;
    DECLARE @Sql nvarchar(max)= N'
        SELECT Reference, Libelle, PrixCatalogue
        FROM dbo.Produit
        WHERE LEFT(Reference,LEN(@PPrefixe))=@PPrefixe
          AND PrixCatalogue>=@PMin
        ORDER BY '+QUOTENAME(@Tri)+N' '+@Sens+N', Reference ASC;';
    EXEC sys.sp_executesql @stmt=@Sql,
        @params=N'@PPrefixe nvarchar(30), @PMin decimal(10,2)',
        @PPrefixe=@Prefixe, @PMin=@PrixMinimum;
END;
GO
EXEC dbo.usp_LBD_P09_Recherche @Prefixe=N'CLAV', @PrixMinimum=0;
EXEC dbo.usp_LBD_P09_Recherche @Prefixe=N'', @PrixMinimum=20,
     @Tri=N'PrixCatalogue', @Sens=N'DESC';
GO
BEGIN TRY
    EXEC dbo.usp_LBD_P09_Recherche @Tri=N'MotDePasse';
END TRY BEGIN CATCH
    SELECT ERROR_NUMBER() AS CodeRejetAttendu;
END CATCH;

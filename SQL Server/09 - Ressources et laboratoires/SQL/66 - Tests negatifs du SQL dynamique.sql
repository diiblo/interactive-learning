-- CH28. Les quatre tests invalides doivent etre REFUSES avant execution dynamique.
USE [LBD_GestionCommerciale];
GO
BEGIN TRY
    EXEC dbo.usp_LBD_C28_CatalogueTrie @Colonne=N'ClientID';
END TRY BEGIN CATCH
    SELECT N'colonne rejetee' AS Test, ERROR_NUMBER() AS Code;
END CATCH;
BEGIN TRY
    EXEC dbo.usp_LBD_C28_CatalogueTrie @Sens=N'INVA';
END TRY BEGIN CATCH
    SELECT N'sens rejete' AS Test, ERROR_NUMBER() AS Code;
END CATCH;
BEGIN TRY
    EXEC dbo.usp_LBD_C28_CatalogueTrie @Minimum=-1;
END TRY BEGIN CATCH
    SELECT N'seuil rejete' AS Test, ERROR_NUMBER() AS Code;
END CATCH;
BEGIN TRY
    EXEC dbo.usp_LBD_C28_CatalogueTrie @Colonne=NULL;
END TRY BEGIN CATCH
    SELECT N'tri nul rejete' AS Test, ERROR_NUMBER() AS Code;
END CATCH;
-- Aucun INSERT/UPDATE/DELETE/DROP n'est exécuté sur les tables métier.

USE SSIS_Lab;
GO
IF (SELECT COUNT(*) FROM dbo.TauxChangeBruts) <> 8
    THROW 50001, N'Le volume attendu est de 8 lignes : verifier la source et le vidage de la table.', 1;

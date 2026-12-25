-- CH25. Recette en lecture seule. Fonctions installées par le script 55.
USE [LBD_GestionCommerciale];
GO
SELECT dbo.ufn_LBD_C25_TotalLigne(3, 19.50) AS MontantAttendu_58_50;
SELECT dbo.ufn_LBD_C25_TotalLigne(NULL, 19.50) AS MontantInconnu_NULL;
SELECT COUNT(*) AS NombreReferences,
       COALESCE(SUM(MontantHistorique), 0) AS TotalAttendu_99_30
FROM dbo.ufn_LBD_C25_LignesCommande(N'COM-001');
SELECT COUNT(*) AS ZeroLigne
FROM dbo.ufn_LBD_C25_LignesCommande(N'COM-INCONNUE-25');
-- En présence de données supplémentaires ajoutées par l'apprenant,
-- les tests COM-001 supposent que cette commande historique n'a pas été altérée.

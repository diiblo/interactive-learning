/* LECTURE SEULE. Les resultats attendus 6/8/3/21 ne valent qu'apres le vrai chargement. */
IF OBJECT_ID(N'SSIS_Lab.dbo.DW26_FactTaux',N'U') IS NULL BEGIN PRINT N'Créer le schema DW26'; RETURN; END;
SELECT (SELECT COUNT_BIG(*) FROM SSIS_Lab.dbo.TauxProjet03) AS Source,
       (SELECT COUNT_BIG(*) FROM SSIS_Lab.dbo.DW26_DimDevise) AS Devises,
       (SELECT COUNT_BIG(*) FROM SSIS_Lab.dbo.DW26_DimDate) AS Dates,
       (SELECT COUNT_BIG(*) FROM SSIS_Lab.dbo.DW26_DimCanal) AS Canaux,
       (SELECT COUNT_BIG(*) FROM SSIS_Lab.dbo.DW26_FactTaux) AS Faits;
SELECT f.FichierSource,COUNT_BIG(*) AS Nb FROM SSIS_Lab.dbo.DW26_FactTaux f GROUP BY f.FichierSource;
SELECT d.CodeDeviseNet,COUNT_BIG(*) AS NbTaux,AVG(CONVERT(DECIMAL(19,6),f.TauxMoyen)) AS TauxMoyen
FROM SSIS_Lab.dbo.DW26_FactTaux f JOIN SSIS_Lab.dbo.DW26_DimDevise d ON d.DeviseKey=f.DeviseKey
GROUP BY d.CodeDeviseNet ORDER BY d.CodeDeviseNet;
SELECT c.CanalNet,COUNT_BIG(*) AS Nb FROM SSIS_Lab.dbo.DW26_FactTaux f
JOIN SSIS_Lab.dbo.DW26_DimCanal c ON c.CanalKey=f.CanalKey GROUP BY c.CanalNet ORDER BY c.CanalNet;

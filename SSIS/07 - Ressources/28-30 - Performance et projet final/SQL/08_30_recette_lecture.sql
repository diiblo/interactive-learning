/* LECTURE SEULE : exigences du scenario canonique, ne démontre pas une exécution SSIS. */
USE SSIS_Lab;
GO
SELECT N'Source' AS Controle,COUNT(*) AS Observé,21 AS Attendu FROM dbo.TauxProjet03
UNION ALL SELECT N'Devise DW26',COUNT(*),6 FROM dbo.DW26_DimDevise
UNION ALL SELECT N'Date DW26',COUNT(*),8 FROM dbo.DW26_DimDate
UNION ALL SELECT N'Canal DW26',COUNT(*),3 FROM dbo.DW26_DimCanal
UNION ALL SELECT N'Faits DW27',COUNT(*),21 FROM dbo.DW27_FactTaux
UNION ALL SELECT N'Versions DW27',COUNT(*),7 FROM dbo.DW27_DimDeviseHist;
SELECT FichierSource,Ligne,COUNT(*) AS N FROM dbo.TauxProjet03
GROUP BY FichierSource,Ligne HAVING COUNT(*)<>1;
SELECT COUNT(*) AS NbFaitsOrphelins
FROM dbo.DW27_FactTaux f
LEFT JOIN dbo.DW27_DimDeviseHist h ON h.DeviseHistKey=f.DeviseHistKey
LEFT JOIN dbo.DW26_DimDate d ON d.DateKey=f.DateKey
LEFT JOIN dbo.DW26_DimCanal c ON c.CanalKey=f.CanalKey
WHERE h.DeviseHistKey IS NULL OR d.DateKey IS NULL OR c.CanalKey IS NULL;
SELECT COUNT(*) AS NbFaitsHorsValidite
FROM dbo.DW27_FactTaux f
JOIN dbo.DW27_DimDeviseHist h ON h.DeviseHistKey=f.DeviseHistKey
JOIN dbo.DW26_DimDate d ON d.DateKey=f.DateKey
WHERE d.DateTaux<h.ValidFrom OR (h.ValidTo IS NOT NULL AND d.DateTaux>=h.ValidTo);
SELECT h.ValidFrom,h.ValidTo,COUNT(*) AS NbEUR
FROM dbo.DW27_FactTaux f JOIN dbo.DW27_DimDeviseHist h ON h.DeviseHistKey=f.DeviseHistKey
WHERE h.CodeDeviseNet=N'EUR' GROUP BY h.ValidFrom,h.ValidTo ORDER BY h.ValidFrom;

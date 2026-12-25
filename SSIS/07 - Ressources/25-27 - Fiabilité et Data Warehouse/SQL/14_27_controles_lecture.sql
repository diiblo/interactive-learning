/* LECTURE SEULE. A executer APRES chargement et mise a jour Type 2. */
IF OBJECT_ID(N'SSIS_Lab.dbo.DW27_DimDeviseHist',N'U') IS NULL BEGIN PRINT N'Pas de dimension DW27'; RETURN; END;
SELECT CodeDeviseNet,Libelle,ValidFrom,ValidTo,IsCurrent,DeviseHistKey
 FROM SSIS_Lab.dbo.DW27_DimDeviseHist ORDER BY CodeDeviseNet,ValidFrom;
SELECT COUNT_BIG(*) AS NbVersions,
 SUM(CASE WHEN IsCurrent=1 THEN 1 ELSE 0 END) AS NbCourantes
 FROM SSIS_Lab.dbo.DW27_DimDeviseHist;
SELECT a.CodeDeviseNet,a.DeviseHistKey AS KeyA,b.DeviseHistKey AS KeyB
FROM SSIS_Lab.dbo.DW27_DimDeviseHist a JOIN SSIS_Lab.dbo.DW27_DimDeviseHist b
 ON a.CodeDeviseNet=b.CodeDeviseNet AND a.DeviseHistKey<b.DeviseHistKey
 AND a.ValidFrom<COALESCE(b.ValidTo,CONVERT(DATE,'99991231'))
 AND b.ValidFrom<COALESCE(a.ValidTo,CONVERT(DATE,'99991231'));
IF OBJECT_ID(N'SSIS_Lab.dbo.DW27_FactTaux',N'U') IS NOT NULL
BEGIN
 SELECT COUNT_BIG(*) AS NbFaitsHist FROM SSIS_Lab.dbo.DW27_FactTaux;
 SELECT h.CodeDeviseNet,h.Libelle,COUNT_BIG(*) AS NbFaits
 FROM SSIS_Lab.dbo.DW27_FactTaux f
 JOIN SSIS_Lab.dbo.DW27_DimDeviseHist h ON h.DeviseHistKey=f.DeviseHistKey
 GROUP BY h.CodeDeviseNet,h.Libelle ORDER BY h.CodeDeviseNet,h.Libelle;
 SELECT f.FichierSource,f.Ligne,h.CodeDeviseNet,h.Libelle,d.DateTaux
 FROM SSIS_Lab.dbo.DW27_FactTaux f
 JOIN SSIS_Lab.dbo.DW27_DimDeviseHist h ON h.DeviseHistKey=f.DeviseHistKey
 JOIN SSIS_Lab.dbo.DW26_DimDate d ON d.DateKey=f.DateKey
 WHERE h.CodeDeviseNet=N'EUR' ORDER BY d.DateTaux,f.FichierSource,f.Ligne;
END;

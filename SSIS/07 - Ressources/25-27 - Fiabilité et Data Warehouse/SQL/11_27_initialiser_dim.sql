/* Un premier instantane courant pour chaque devise; relancable sans duplication. */
USE SSIS_Lab;
GO
IF NOT EXISTS(SELECT 1 FROM dbo.DW26_DimDevise) THROW 52702,N'Dimension DW26 vide.',1;
INSERT dbo.DW27_DimDeviseHist(CodeDeviseNet,Libelle,ValidFrom,ValidTo,IsCurrent)
SELECT d.CodeDeviseNet,d.Libelle,CONVERT(DATE,'19000101'),NULL,1
FROM dbo.DW26_DimDevise d
WHERE NOT EXISTS(SELECT 1 FROM dbo.DW27_DimDeviseHist h WHERE h.CodeDeviseNet=d.CodeDeviseNet);
SELECT CodeDeviseNet,Libelle,ValidFrom,ValidTo,IsCurrent
FROM dbo.DW27_DimDeviseHist ORDER BY CodeDeviseNet,ValidFrom;

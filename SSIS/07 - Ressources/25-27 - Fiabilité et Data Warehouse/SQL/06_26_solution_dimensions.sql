/* CORRIGE SQL : a utiliser APRES avoir tente les Data Flows SSIS du chapitre 26.
   Un resultat ne remplace pas une preuve d'execution SSIS. Les noms correspondent au CSV fourni. */
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.TauxProjet03',N'U') IS NULL THROW 52601,N'TauxProjet03 absente.',1;
IF (SELECT COUNT(*) FROM dbo.TauxProjet03)=0 THROW 52602,N'Aucune donnee source.',1;
INSERT dbo.DW26_DimDevise(CodeDeviseNet,Libelle)
SELECT v.CodeDeviseNet,v.Libelle FROM (VALUES
 (N'EUR',N'Euro'),(N'USD',N'Dollar américain'),(N'CHF',N'Franc suisse'),
 (N'GBP',N'Livre sterling'),(N'JPY',N'Yen japonais'),(N'CAD',N'Dollar canadien')
) v(CodeDeviseNet,Libelle)
WHERE EXISTS (SELECT 1 FROM dbo.TauxProjet03 s WHERE s.CodeDeviseNet=v.CodeDeviseNet)
 AND NOT EXISTS (SELECT 1 FROM dbo.DW26_DimDevise d WHERE d.CodeDeviseNet=v.CodeDeviseNet);
INSERT dbo.DW26_DimDate(DateKey,DateTaux,Annee,Mois,Jour)
SELECT CONVERT(INT,CONVERT(CHAR(8),x.DateTaux,112)),x.DateTaux,
       YEAR(x.DateTaux),MONTH(x.DateTaux),DAY(x.DateTaux)
FROM (SELECT DISTINCT DateTaux FROM dbo.TauxProjet03) x
WHERE NOT EXISTS(SELECT 1 FROM dbo.DW26_DimDate d WHERE d.DateTaux=x.DateTaux);
INSERT dbo.DW26_DimCanal(CanalNet)
SELECT DISTINCT t.CanalNet FROM dbo.TauxProjet03 t
WHERE NOT EXISTS(SELECT 1 FROM dbo.DW26_DimCanal c WHERE c.CanalNet=t.CanalNet);
SELECT (SELECT COUNT(*) FROM dbo.DW26_DimDevise) AS NbDevise,
       (SELECT COUNT(*) FROM dbo.DW26_DimDate) AS NbDate,
       (SELECT COUNT(*) FROM dbo.DW26_DimCanal) AS NbCanal;

/* Lire les volumes sources AVANT CH13 ; ne modifie aucune ligne. */
USE SSIS_Lab;
GO
SELECT N'CH09_TECHNIQUE' AS Origine,COUNT(*) AS N FROM dbo.RejetsTechniques
UNION ALL SELECT N'CH09_METIER',COUNT(*) FROM dbo.RejetsMetier
UNION ALL SELECT N'CH10_NO_MATCH',COUNT(*) FROM dbo.TauxSansReference
UNION ALL SELECT N'CH09_WEB',COUNT(*) FROM dbo.TauxValidesWeb
UNION ALL SELECT N'CH09_AUTRES',COUNT(*) FROM dbo.TauxValidesAutres;
SELECT LigneSource,DateTauxSource,TauxMoyenSource,ErrorCode,ErrorColumn
FROM dbo.RejetsTechniques ORDER BY TRY_CONVERT(INT,LigneSource);
SELECT Ligne,MotifRejet FROM dbo.RejetsMetier ORDER BY Ligne;
SELECT Ligne,CodeDeviseNet FROM dbo.TauxSansReference ORDER BY Ligne;

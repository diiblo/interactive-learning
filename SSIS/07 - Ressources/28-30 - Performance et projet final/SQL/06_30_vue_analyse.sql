/* DDL LAB : vue de consultation métier. Ne modifie aucune donnée existante. */
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.DW27_FactTaux',N'U') IS NULL
 THROW 53001,N'Les faits historisés du chapitre 27 manquent.',1;
GO
CREATE OR ALTER VIEW dbo.DW30_VueTauxHist
AS
SELECT f.FichierSource,f.Ligne,d.DateTaux,h.CodeDeviseNet,h.Libelle,
       h.ValidFrom,h.ValidTo,h.IsCurrent,c.CanalNet,
       f.TauxMoyen,f.TauxCloture,f.DeviseHistKey
FROM dbo.DW27_FactTaux AS f
JOIN dbo.DW27_DimDeviseHist AS h ON h.DeviseHistKey=f.DeviseHistKey
JOIN dbo.DW26_DimDate AS d ON d.DateKey=f.DateKey
JOIN dbo.DW26_DimCanal AS c ON c.CanalKey=f.CanalKey;
GO

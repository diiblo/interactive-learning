/* LECTURE SEULE. Diagnostic de la source qualifiée. */
USE SSIS_Lab;
GO
SELECT FichierSource,COUNT(*) AS Lignes,MIN(DateTaux) AS Premiere,MAX(DateTaux) AS Derniere
FROM dbo.TauxProjet03 GROUP BY FichierSource ORDER BY FichierSource;
SELECT CodeDeviseNet,COUNT(*) AS Nombre FROM dbo.TauxProjet03
GROUP BY CodeDeviseNet ORDER BY CodeDeviseNet;
SELECT COUNT(*) AS NbSansCanal FROM dbo.TauxProjet03
WHERE CanalNet IS NULL OR LTRIM(RTRIM(CanalNet))=N'';

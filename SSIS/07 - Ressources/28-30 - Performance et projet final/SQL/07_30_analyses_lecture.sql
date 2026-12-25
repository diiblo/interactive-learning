/* LECTURE SEULE. Après création de la vue de labo. */
USE SSIS_Lab;
GO
SELECT CanalNet,COUNT(*) AS NombreObservations
FROM dbo.DW30_VueTauxHist GROUP BY CanalNet ORDER BY CanalNet;
SELECT CodeDeviseNet,CanalNet,COUNT(*) AS NbObservations,
       CAST(AVG(CAST(TauxMoyen AS DECIMAL(18,6))) AS DECIMAL(18,6)) AS MoyenneTaux
FROM dbo.DW30_VueTauxHist GROUP BY CodeDeviseNet,CanalNet
ORDER BY CodeDeviseNet,CanalNet;
SELECT Libelle,ValidFrom,ValidTo,COUNT(*) AS NbEUR
FROM dbo.DW30_VueTauxHist WHERE CodeDeviseNet=N'EUR'
GROUP BY Libelle,ValidFrom,ValidTo ORDER BY ValidFrom;

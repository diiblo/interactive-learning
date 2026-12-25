USE SSIS_Lab;
GO
/* Après CH07 seul : convertis = 10, techniques = 2 */
SELECT 'CH07 Convertis' AS Controle, COUNT(*) AS Nb FROM dbo.TauxConvertis
UNION ALL SELECT 'CH08 Enrichis', COUNT(*) FROM dbo.TauxEnrichis
UNION ALL SELECT 'CH09 WEB', COUNT(*) FROM dbo.TauxValidesWeb
UNION ALL SELECT 'CH09 Autres', COUNT(*) FROM dbo.TauxValidesAutres
UNION ALL SELECT 'CH09 Metier', COUNT(*) FROM dbo.RejetsMetier
UNION ALL SELECT 'CH09 Quarantaine', COUNT(*) FROM dbo.TauxQuarantaine
UNION ALL SELECT 'Techniques (dernier package)', COUNT(*) FROM dbo.RejetsTechniques;
GO
SELECT Ligne, CodeDeviseNet, CanalNet, EcartTaux, MotifRejet
FROM dbo.TauxEnrichis ORDER BY Ligne;
SELECT Ligne, MotifRejet, CodeDeviseNet, CanalNet
FROM dbo.RejetsMetier ORDER BY Ligne;
SELECT LigneSource, DateTauxSource, TauxMoyenSource, ErrorCode, ErrorColumn
FROM dbo.RejetsTechniques ORDER BY LigneSource;

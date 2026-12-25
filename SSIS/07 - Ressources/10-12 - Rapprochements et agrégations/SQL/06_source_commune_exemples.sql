/* Requêtes utilisables en mode 'SQL command' des OLE DB Source. Ne pas
   exécuter ensemble comme un seul composant source SSIS. */
USE SSIS_Lab;
GO
-- CH10 : 7 lignes valides issues de CH09 (mêmes métadonnées des deux côtés).
SELECT Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet
FROM dbo.TauxValidesWeb
UNION ALL
SELECT Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet
FROM dbo.TauxValidesAutres;
-- CH11 SOURCE A (7 lignes après CH10 : appariées + non appariées).
SELECT Ligne AS LigneSource,TauxMoyen AS TauxSource FROM dbo.TauxAvecReference
UNION ALL
SELECT Ligne AS LigneSource,TauxMoyen AS TauxSource FROM dbo.TauxSansReference;
-- CH11 SOURCE B (7 lignes après import du CSV de contrôle).
SELECT Ligne AS LigneControle,TauxControle FROM dbo.ControleTauxExterne;
-- CH12 : pour Row Count / Sort / Aggregate.
SELECT Ligne,Statut,TauxSource,TauxControle FROM dbo.TauxRapproches;

/* Requêtes SELECT à coller dans les OLE DB Source SSIS.
   Dans la propriété SQL command d'une source, NE PAS coller USE ou GO. */
USE SSIS_Lab;
GO
-- CH13 (6 lignes après CH09 + CH10) :
SELECT TypeRejet,LigneSource,CodeDeviseBrut,DateTauxBrute,
       TauxMoyenBrut,Motif,ErrorCode,ErrorColumn
FROM dbo.vRejetsSourceCH13;
-- CH14 (3 + 4 = 7) :
SELECT Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet
FROM dbo.TauxValidesWeb
UNION ALL
SELECT Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet
FROM dbo.TauxValidesAutres;

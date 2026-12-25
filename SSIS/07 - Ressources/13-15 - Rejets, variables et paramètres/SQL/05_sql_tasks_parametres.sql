/* Fragments SQL pour Execute SQL Task, sans USE ni GO ; connexion = SSIS_Lab.
   OLE DB : Parameter Name 0 => LotId, 1 => NbLignes pour la tâche de bilan. */
-- CH13 : purge de l'unique lot d'exercice (aucun paramètre nécessaire).
DELETE FROM dbo.RejetsCentralises WHERE LotId = N'CH13_BASE';
-- CH14 : coller le bloc suivant DANS LA TÂCHE DE PURGE CH14 (seul).
-- DECLARE @LotId NVARCHAR(50)=?;
-- DELETE FROM dbo.BilanExecutionLot WHERE LotId=@LotId;
-- DELETE FROM dbo.TauxChargementVariable WHERE LotId=@LotId;
-- CH14 : coller le bloc suivant DANS LA TÂCHE BILAN CH14 (seul).
-- INSERT INTO dbo.BilanExecutionLot (LotId,Chapitre,NbChargees) VALUES (?,14,?);
-- CH15 : coller le bloc suivant DANS LA TÂCHE DE PURGE CH15 (seul).
-- DECLARE @LotId NVARCHAR(50)=?;
-- DELETE FROM dbo.TauxChargementParam WHERE LotId=@LotId;

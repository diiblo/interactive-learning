/* Exemples de purge, volontairement COMMENTÉS.
   Exécuter uniquement sur SSIS_Lab et uniquement le bon lot. */
USE SSIS_Lab;
GO
-- CH13 :
-- DELETE FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE';
-- CH14 :
-- DELETE FROM dbo.BilanExecutionLot WHERE LotId=N'CH14_BASE';
-- DELETE FROM dbo.TauxChargementVariable WHERE LotId=N'CH14_BASE';
-- CH15 (un seul lot à la fois) :
-- DELETE FROM dbo.TauxChargementParam WHERE LotId=N'CH15_BASE';
-- DELETE FROM dbo.TauxChargementParam WHERE LotId=N'CH15_VARIANTE';
-- Ne pas supprimer des données CH09/CH10 pour relancer CH13–CH15.

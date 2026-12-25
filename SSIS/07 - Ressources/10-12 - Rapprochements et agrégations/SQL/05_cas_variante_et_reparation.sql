/* Expériences FACULTATIVES, instance de formation uniquement.
   Revenir au jeu de base avant l'audit strict. */
USE SSIS_Lab;
GO
-- Pour transformer la ligne 8 en correspondance Lookup, ajouter JPY :
-- INSERT INTO dbo.RefDevise(CodeDevise,FamilleDevise,LibelleDevise)
-- VALUES(N'JPY',N'Asie',N'Yen japonais');
-- Rejouer CH10 seulement après avoir vidé ses deux tables ; attendre alors 7 / 0.
-- Pour revenir à l'état initial de 6 / 1 :
-- DELETE FROM dbo.RefDevise WHERE CodeDevise=N'JPY';
-- Rejouer CH10 après purge des deux tables.
-- Si vous testez controle_taux_11_variante.csv, son ajout de Ligne=9
-- transforme le résultat CH11 en APPARIE=7, SOURCE_SEULE=0, CONTROLE_SEUL=1.
-- Purger ControleTauxExterne/TauxRapproches/SyntheseStatut avant de rejouer
-- le CSV de base et les chapitres 11 puis 12.

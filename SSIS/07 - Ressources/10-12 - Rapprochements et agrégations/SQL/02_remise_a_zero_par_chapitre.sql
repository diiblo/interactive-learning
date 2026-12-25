/* Décommenter UN bloc à la fois. Destructif seulement pour les tables ciblées.
   N'exécuter que dans SSIS_Lab et après avoir conservé les preuves. */
USE SSIS_Lab;
GO
-- CH10 : ne vide jamais les sorties du CH09.
-- TRUNCATE TABLE dbo.TauxAvecReference;
-- TRUNCATE TABLE dbo.TauxSansReference;

-- CH11 : importer le fichier de contrôle, puis rapprocher.
-- TRUNCATE TABLE dbo.ControleTauxExterne;
-- TRUNCATE TABLE dbo.TauxRapproches;

-- CH12 : recalculer sa synthèse.
-- TRUNCATE TABLE dbo.SyntheseStatut;

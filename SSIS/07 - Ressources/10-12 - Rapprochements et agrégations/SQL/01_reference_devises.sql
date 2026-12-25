/* Remet l'état de référence initial déterministe, JPY volontairement absent.
   A lancer UNIQUEMENT dans le labo, après le script 00. */
USE SSIS_Lab;
GO
DELETE FROM dbo.RefDevise;
INSERT INTO dbo.RefDevise(CodeDevise,FamilleDevise,LibelleDevise) VALUES
(N'EUR',N'Europe',N'Euro'),
(N'USD',N'Amerique',N'Dollar americain'),
(N'CHF',N'Europe',N'Franc suisse'),
(N'GBP',N'Europe',N'Livre sterling'),
(N'CAD',N'Amerique',N'Dollar canadien');
SELECT CodeDevise,FamilleDevise,LibelleDevise FROM dbo.RefDevise ORDER BY CodeDevise;

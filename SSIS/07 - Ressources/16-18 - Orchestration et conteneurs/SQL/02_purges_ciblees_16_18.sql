/* MODELE volontairement COMMENTE : ne pas exécuter sans remplacer les exemples
   par les chemins réellement chargés ET vérifier DB_NAME() = SSIS_Lab.
   Supprimer les traces de journal est facultatif et efface l'historique.
   Ne jamais supprimer de données des lots 04–15 ni d'AdventureWorksDW2025.
*/
USE SSIS_Lab;
GO
SELECT DB_NAME() AS BaseCourante;
SELECT DISTINCT FichierSource FROM dbo.TauxBatch_16_18 ORDER BY FichierSource;
-- Exemple APRÈS vérification :
-- DELETE FROM dbo.TauxBatch_16_18 WHERE FichierSource=N'C:\SSIS-Lab\16-18\Entree\taux_lot_A.csv';
-- Pour les tests uniquement, adapter le chemin et supprimer les lignes partielles :
-- DELETE FROM dbo.TauxBatch_16_18 WHERE FichierSource=N'C:\SSIS-Lab\16-18\Tests\taux_test_invalide.csv';
-- Historique des journaux : aucune purge nécessaire pour les validations des chapitres 16–18.

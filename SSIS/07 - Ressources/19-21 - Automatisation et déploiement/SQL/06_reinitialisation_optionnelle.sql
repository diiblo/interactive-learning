/* OPTIONNEL, DESTRUCTIF : lecture seule par défaut.
   Pour recommencer sur une instance de LABORATOIRE vierge, vous pouvez
   décommenter manuellement UNE commande après sauvegarde et vérification
   du nom de la base et du périmètre. Ne jamais lancer sur production.
*/
USE SSIS_Lab;
GO
SELECT N'Aucune donnée supprimée : commandes ci-dessous volontairement commentées.' AS Etat;
-- DELETE FROM dbo.TauxProjet03;        -- destructif : toutes les lignes d'exercice
-- DELETE FROM dbo.JournalProjet03;     -- destructif : historique de labo
-- DELETE FROM dbo.EvenementsSSIS20;   -- destructif : historique d'erreurs de labo

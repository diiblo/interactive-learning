/* CH20 — EXTRAIT A COLLER DANS UNE Execute SQL Task du handler OnError.
   Connexion OLE DB sur SSIS_Lab, ResultSet=None.
   Input parameters : 0=System::SourceName (String),
      1=System::ErrorDescription (String), 2=System::ErrorCode (Int32).
   Vérifier les types/support de la version SSIS installée.
*/
INSERT INTO dbo.EvenementsSSIS20 (SourceNom,Description,CodeErreur)
VALUES (?, ?, ?);

/* Requête SSMS de CONSULTATION (pas à coller dans la tâche). */
SELECT TOP (20) EvenementId,SourceNom,CodeErreur,Description,DateEvenement
FROM dbo.EvenementsSSIS20 ORDER BY EvenementId DESC;

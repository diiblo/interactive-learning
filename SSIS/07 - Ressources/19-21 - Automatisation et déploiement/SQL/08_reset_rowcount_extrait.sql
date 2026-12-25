/* EXEMPLE pour SQL_ResetCompteur : si tu préfères Execute SQL Task à Expression Task.
   OLE DB vers SSIS_Lab ; ResultSet = Single row ; aucun paramètre d'entrée.
   Onglet Result Set : Result Name = 0, Variable Name = User::NbChargees.
   Lancer avant chaque Data Flow, donc À L'INTÉRIEUR de Foreach.
*/
SELECT CAST(0 AS INT) AS NbChargees;

/* Extension facultative : lecture seule, ne modifie aucune table AdventureWorksDW2025.
   Ne suppose aucune version particulière de son schéma. */
IF DB_ID(N'AdventureWorksDW2025') IS NULL
BEGIN
    PRINT N'AdventureWorksDW2025 absente : ignorer cet exercice facultatif.';
END
ELSE
BEGIN
    EXEC(N'USE AdventureWorksDW2025;
      SELECT TOP (20) TABLE_SCHEMA,TABLE_NAME
      FROM INFORMATION_SCHEMA.TABLES
      WHERE TABLE_TYPE = ''BASE TABLE''
      ORDER BY TABLE_SCHEMA,TABLE_NAME;');
END;

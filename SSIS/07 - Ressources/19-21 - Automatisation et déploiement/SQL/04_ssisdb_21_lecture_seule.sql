/* Lecture seule — lancer dans SSMS contre l'instance de test si SSISDB existe.
   La visibilité des résultats dépend des permissions du compte connecté.
   Aucun appel de procédure de déploiement ou lancement automatique.
*/
IF DB_ID(N'SSISDB') IS NULL
BEGIN
    PRINT N'SSISDB absent : creer ou configurer le catalogue sur une instance de test.';
    RETURN;
END;
SELECT TOP (20)
    execution_id,folder_name,project_name,package_name,status,start_time,end_time
FROM SSISDB.catalog.executions
WHERE folder_name=N'SSIS_Formation' AND project_name=N'SSIS_Cursus'
ORDER BY execution_id DESC;
DECLARE @Id BIGINT = (SELECT MAX(execution_id)
    FROM SSISDB.catalog.executions
    WHERE folder_name=N'SSIS_Formation' AND project_name=N'SSIS_Cursus');
IF @Id IS NOT NULL
BEGIN
    SELECT TOP (50) operation_id,message_time,message_type,message_source_name,message
    FROM SSISDB.catalog.event_messages
    WHERE operation_id = @Id
    ORDER BY event_message_id DESC;
END;

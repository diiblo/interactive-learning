-- Chapitre 23 : boucles courtes, sorties garanties, aucune écriture en table.
USE [LBD_GestionCommerciale];
GO
DECLARE @N int = 1, @Somme int = 0;
WHILE @N <= 5
BEGIN
    SET @Somme = @Somme + @N;
    SET @N = @N + 1;
END;
SELECT @Somme AS Somme1a5, @N AS CompteurFinal; -- 15 et 6
GO
DECLARE @N int = 1;
WHILE @N <= 20
BEGIN
    IF @N % 7 = 0 BREAK;
    SET @N = @N + 1;
END;
SELECT @N AS PremierMultipleDe7; -- 7
GO
DECLARE @N int = 0, @SommePairs int = 0;
WHILE @N < 6
BEGIN
    SET @N = @N + 1; -- Toujours avant CONTINUE.
    IF @N % 2 <> 0 CONTINUE;
    SET @SommePairs = @SommePairs + @N;
END;
SELECT @SommePairs AS SommePairs; -- 12
GO

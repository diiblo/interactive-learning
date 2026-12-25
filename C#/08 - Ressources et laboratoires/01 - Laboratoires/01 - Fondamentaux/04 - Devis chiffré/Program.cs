string intervention = "Remplacement de disque";
int nombreHeures = 3;
decimal tarifHoraire = 35m;
decimal fraisDeplacement = 15m;

decimal mainOeuvre = nombreHeures * tarifHoraire;
decimal horsTaxe = mainOeuvre + fraisDeplacement;
decimal tva = horsTaxe * 0.20m;
decimal toutesTaxes = horsTaxe + tva;

Console.WriteLine($"Intervention : {intervention}");
Console.WriteLine($"Main d'œuvre : {mainOeuvre}");
Console.WriteLine($"Total HT : {horsTaxe}");
Console.WriteLine($"Total TTC : {toutesTaxes}");

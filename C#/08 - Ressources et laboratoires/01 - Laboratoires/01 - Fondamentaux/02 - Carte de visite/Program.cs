Console.WriteLine("=== Carte de visite ===");
Console.Write("Ton prénom : ");
string prenom = Console.ReadLine() ?? "";
Console.Write("Ta ville : ");
string ville = Console.ReadLine() ?? "";
Console.WriteLine();
Console.WriteLine($"Prénom : {prenom}");
Console.WriteLine($"Ville : {ville}");

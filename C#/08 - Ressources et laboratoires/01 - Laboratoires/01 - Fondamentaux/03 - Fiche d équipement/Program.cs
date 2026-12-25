string reference = "ECR-004";
string designation = "Écran 24 pouces";
int stock = 6;
decimal prixUnitaire = 129.90m;
bool commandePossible = true;

Console.WriteLine("=== Fiche équipement ===");
Console.WriteLine($"Référence : {reference}");
Console.WriteLine($"Nom : {designation}");
Console.WriteLine($"Stock : {stock}");
Console.WriteLine($"Prix : {prixUnitaire}");
Console.WriteLine($"Commande possible : {commandePossible}");

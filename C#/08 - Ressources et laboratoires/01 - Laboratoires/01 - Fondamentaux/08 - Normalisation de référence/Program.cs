string saisie = "  it-014  ";
string reference = saisie.Trim().ToUpperInvariant();

if (reference.StartsWith("IT-", StringComparison.Ordinal))
{
    Console.WriteLine($"Référence acceptée : {reference}");
}
else
{
    Console.WriteLine("Préfixe IT- manquant");
}

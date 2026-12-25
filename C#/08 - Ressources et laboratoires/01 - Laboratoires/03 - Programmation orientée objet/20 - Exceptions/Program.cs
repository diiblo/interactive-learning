Compte compte = new Compte(30);
foreach (int montant in new[] { 10, 50, -2, 20 })
{
    try
    {
        compte.Debiter(montant);
        Console.WriteLine($"Débit {montant} : solde {compte.Solde}");
    }
    catch (ArgumentOutOfRangeException)
    {
        Console.WriteLine("Montant négatif refusé");
    }
    catch (InvalidOperationException)
    {
        Console.WriteLine("Solde insuffisant");
    }
}

class Compte
{
    public int Solde { get; private set; }
    public Compte(int solde) { Solde = solde; }
    public void Debiter(int montant)
    {
        if (montant < 0) throw new ArgumentOutOfRangeException(nameof(montant));
        if (montant > Solde) throw new InvalidOperationException("Solde insuffisant");
        Solde -= montant;
    }
}

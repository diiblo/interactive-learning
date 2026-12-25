int heures = 2;
decimal tarifHoraire = 45m;
decimal forfait = 20m;

decimal montant = CalculerCout(heures, tarifHoraire, forfait);
AfficherDevis(heures, montant);

static decimal CalculerCout(int heures, decimal tarif, decimal forfait)
{
    return heures * tarif + forfait;
}

static void AfficherDevis(int heures, decimal cout)
{
    Console.WriteLine($"Durée : {heures} h");
    Console.WriteLine($"Montant : {cout}");
}

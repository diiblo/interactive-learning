DateOnly ouverture = new DateOnly(2026, 11, 27);
DateOnly echeance = ouverture.AddDays(5);
DateOnly verification = new DateOnly(2026, 12, 1);

int joursRestants = echeance.DayNumber - verification.DayNumber;
Console.WriteLine($"Échéance : {echeance:yyyy-MM-dd}");
Console.WriteLine($"Jours restants : {joursRestants}");

if (verification > echeance)
{
    Console.WriteLine("En retard");
}
else
{
    Console.WriteLine("Dans le délai");
}

Ticket ticket = new("  Problème écran  ");
Console.WriteLine(ticket.Sujet); // Problème écran

public sealed class Ticket
{
    public Ticket(string sujet) { Sujet = sujet; }
    public string Sujet
    {
        get => field;
        set => field = string.IsNullOrWhiteSpace(value)
            ? throw new ArgumentException("Sujet obligatoire")
            : value.Trim();
    }
}

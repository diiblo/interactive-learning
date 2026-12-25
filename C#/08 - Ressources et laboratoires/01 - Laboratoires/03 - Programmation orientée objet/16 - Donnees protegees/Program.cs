Ticket? ticket = Ticket.Creer("INC-701", 20);
Console.WriteLine(ticket?.Reference);
Console.WriteLine(ticket?.DefinirDuree(-1)); // False
Console.WriteLine(ticket?.DureeMinutes); // 20

class Ticket
{
    public string Reference { get; }
    public int DureeMinutes { get; private set; }
    private Ticket(string reference, int minutes)
    {
        Reference = reference;
        DureeMinutes = minutes;
    }
    public static Ticket? Creer(string reference, int minutes)
    {
        if (string.IsNullOrWhiteSpace(reference) || minutes < 0) return null;
        return new Ticket(reference, minutes);
    }
    public bool DefinirDuree(int minutes)
    {
        if (minutes < 0) return false;
        DureeMinutes = minutes;
        return true;
    }
}

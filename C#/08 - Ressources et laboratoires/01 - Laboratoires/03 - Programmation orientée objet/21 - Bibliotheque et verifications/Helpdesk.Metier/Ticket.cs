namespace Helpdesk.Metier;

public class Ticket
{
    public string Reference { get; }
    public bool EstClos { get; private set; }
    public int DureeMinutes { get; private set; }

    public Ticket(string reference, int dureeMinutes)
    {
        if (string.IsNullOrWhiteSpace(reference))
            throw new ArgumentException("Référence requise", nameof(reference));
        if (dureeMinutes < 0)
            throw new ArgumentOutOfRangeException(nameof(dureeMinutes));
        Reference = reference;
        DureeMinutes = dureeMinutes;
    }
    public void Clore() { EstClos = true; }
    public bool DefinirDuree(int minutes)
    {
        if (minutes < 0 || EstClos) return false;
        DureeMinutes = minutes;
        return true;
    }
}

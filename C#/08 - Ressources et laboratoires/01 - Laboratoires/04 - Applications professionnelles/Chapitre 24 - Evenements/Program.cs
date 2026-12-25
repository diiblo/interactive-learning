HelpdeskService service = new();
service.TicketCree += AfficherTicket;
service.Creer("INC-24");
service.TicketCree -= AfficherTicket;
service.Creer("INC-25"); // aucun message

static void AfficherTicket(object? source, TicketEventArgs e)
    => Console.WriteLine($"Création : {e.Reference}");

public sealed class TicketEventArgs(string reference) : EventArgs
{
    public string Reference { get; } = reference;
}
public sealed class HelpdeskService
{
    public event EventHandler<TicketEventArgs>? TicketCree;
    public void Creer(string reference)
    {
        if (string.IsNullOrWhiteSpace(reference))
            throw new ArgumentException("Référence vide.");
        TicketCree?.Invoke(this, new TicketEventArgs(reference));
    }
}

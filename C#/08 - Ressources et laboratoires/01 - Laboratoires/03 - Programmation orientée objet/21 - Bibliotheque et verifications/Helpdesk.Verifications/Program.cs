using Helpdesk.Metier;

int essais = 0;
Ticket ticket = new Ticket("INC-1001", 30);
Verifier(!ticket.EstClos, "état ouvert");
Verifier(ticket.DureeMinutes == 30, "durée initiale");
Verifier(ticket.DefinirDuree(45), "durée autorisée");
Verifier(!ticket.DefinirDuree(-5), "durée négative refusée");
Verifier(ticket.DureeMinutes == 45, "durée inchangée après refus");
ticket.Clore();
Verifier(ticket.EstClos, "clôture");
Verifier(!ticket.DefinirDuree(20), "modification interdite après clôture");
ticket.Clore();
Verifier(ticket.EstClos, "clôture idempotente");
try
{
    _ = new Ticket("", 10);
    throw new InvalidOperationException("Création invalide acceptée");
}
catch (ArgumentException) { essais++; }
Console.WriteLine($"{essais} vérifications réussies"); // 9

void Verifier(bool condition, string scenario)
{
    if (!condition) throw new InvalidOperationException($"ÉCHEC : {scenario}");
    essais++;
}

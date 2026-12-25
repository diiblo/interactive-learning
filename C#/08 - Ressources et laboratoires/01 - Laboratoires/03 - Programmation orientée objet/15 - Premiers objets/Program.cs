List<Ticket> tickets = new()
{
    new Ticket { Reference = "INC-101", DureeMinutes = 25 },
    new Ticket { Reference = "INC-102", DureeMinutes = 65 }
};
foreach (Ticket ticket in tickets)
    Console.WriteLine(ticket.Resume());

class Ticket
{
    public string Reference = "";
    public int DureeMinutes;
    public string Resume() => $"{Reference} : {DureeMinutes} min";
}

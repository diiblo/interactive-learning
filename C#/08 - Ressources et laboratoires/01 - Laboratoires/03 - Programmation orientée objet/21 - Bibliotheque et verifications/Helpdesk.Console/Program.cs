using Helpdesk.Metier;

Ticket ticket = new Ticket("INC-1001", 30);
Console.WriteLine($"{ticket.Reference} : {ticket.DureeMinutes} min");
ticket.Clore();
Console.WriteLine($"Clos : {ticket.EstClos}");

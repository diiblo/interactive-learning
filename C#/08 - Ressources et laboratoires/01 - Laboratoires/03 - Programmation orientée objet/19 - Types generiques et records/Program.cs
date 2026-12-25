Boite<TicketResume> resultat = new Boite<TicketResume>(new TicketResume("INC-901", "Ouvert"));
TicketResume copie = resultat.Valeur with { Statut = "Clos" };
Console.WriteLine(resultat.Valeur.Statut); // Ouvert
Console.WriteLine(copie.Statut); // Clos

class Boite<T>
{
    public T Valeur { get; }
    public Boite(T valeur) { Valeur = valeur; }
}
record TicketResume(string Reference, string Statut);

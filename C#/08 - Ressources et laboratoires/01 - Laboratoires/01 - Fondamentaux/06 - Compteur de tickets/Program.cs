int ticketsTraites = 0;
string choix = "";
while (choix != "0")
{
    Console.WriteLine("1 - Traiter un ticket");
    Console.WriteLine("2 - Voir le compteur");
    Console.WriteLine("0 - Quitter");
    Console.Write("Choix : ");
    choix = Console.ReadLine() ?? "";

    switch (choix)
    {
        case "1":
            ticketsTraites++;
            Console.WriteLine("Ticket traité.");
            break;
        case "2":
            Console.WriteLine($"Total traité : {ticketsTraites}");
            break;
        case "0":
            Console.WriteLine("Fin du service.");
            break;
        default:
            Console.WriteLine("Commande inconnue.");
            break;
    }
}

Console.Write("Service totalement arrêté (oui/non) ? ");
string arret = Console.ReadLine() ?? "";
Console.Write("Plusieurs utilisateurs impactés (oui/non) ? ");
string multiple = Console.ReadLine() ?? "";

bool serviceArrete = arret == "oui";
bool plusieursUtilisateurs = multiple == "oui";

if (serviceArrete && plusieursUtilisateurs)
{
    Console.WriteLine("Priorité P1");
}
else if (serviceArrete || plusieursUtilisateurs)
{
    Console.WriteLine("Priorité P2");
}
else
{
    Console.WriteLine("Priorité P3");
}

INotification console = new NotificationConsole();
INotification memoire = new NotificationMemoire();
Notifier(console, "INC-801 terminé");
Notifier(memoire, "INC-802 terminé");
Console.WriteLine(((NotificationMemoire)memoire).Messages.Count); // 1

static void Notifier(INotification service, string texte) => service.Envoyer(texte);
interface INotification { void Envoyer(string message); }
class NotificationConsole : INotification
{
    public void Envoyer(string message) => Console.WriteLine(message);
}
class NotificationMemoire : INotification
{
    public List<string> Messages { get; } = new();
    public void Envoyer(string message) { Messages.Add(message); }
}

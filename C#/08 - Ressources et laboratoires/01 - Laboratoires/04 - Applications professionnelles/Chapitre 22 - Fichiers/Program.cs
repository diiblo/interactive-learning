using System.Text;

string dossier = Path.Combine(AppContext.BaseDirectory, "donnees");
Directory.CreateDirectory(dossier);
string chemin = Path.Combine(dossier, "journal.txt");
File.WriteAllText(chemin, "Ticket INC-22 créé\n", Encoding.UTF8);
File.AppendAllText(chemin, "Ticket INC-22 traité\n", Encoding.UTF8);
string contenu = File.ReadAllText(chemin, Encoding.UTF8);
Console.WriteLine(contenu);

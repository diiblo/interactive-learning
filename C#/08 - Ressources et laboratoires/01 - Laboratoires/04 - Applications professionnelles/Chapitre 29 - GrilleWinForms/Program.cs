using System.ComponentModel;
using System.Windows.Forms;

ApplicationConfiguration.Initialize();
Application.Run(new GrilleForm());

public sealed class TicketLigne
{
    public int Id { get; set; }
    public string Sujet { get; set; } = "";
    public bool EstClos { get; set; }
}

public sealed class GrilleForm : Form
{
    private readonly BindingList<TicketLigne> donnees = new()
    { new() { Id = 1, Sujet = "Écran", EstClos = false } };
    private readonly BindingSource source = new();
    private readonly DataGridView grille = new();

    public GrilleForm()
    {
        Text = "Tickets Helpdesk";
        Width = 700;
        Height = 400;
        grille.Dock = DockStyle.Fill;
        grille.ReadOnly = true;
        grille.AllowUserToAddRows = false;
        grille.AutoGenerateColumns = true;
        source.DataSource = donnees;
        grille.DataSource = source;
        Button ajouter = new() { Text = "Ajouter INC-2", Dock = DockStyle.Top };
        ajouter.Click += (s, e) =>
            donnees.Add(new TicketLigne { Id = 2, Sujet = "Clavier", EstClos = false });
        Controls.Add(grille);
        Controls.Add(ajouter);
    }
}

using System.Windows.Forms;

ApplicationConfiguration.Initialize();
Application.Run(new AccueilForm());

public sealed class AccueilForm : Form
{
    public AccueilForm()
    {
        Text = "Accueil Helpdesk";
        Button nouveau = new() { Text = "Nouveau ticket", Dock = DockStyle.Top };
        Label retour = new() { Dock = DockStyle.Fill };
        nouveau.Click += (s, e) =>
        {
            using SaisieForm dialog = new();
            if (dialog.ShowDialog(this) == DialogResult.OK)
                retour.Text = $"Sujet créé : {dialog.SujetValide}";
        };
        Controls.Add(retour);
        Controls.Add(nouveau);
    }
}

public sealed class SaisieForm : Form
{
    private readonly TextBox zone = new() { Dock = DockStyle.Top };
    public string SujetValide { get; private set; } = "";

    public SaisieForm()
    {
        Text = "Saisir un ticket";
        Button valider = new() { Text = "Valider", Dock = DockStyle.Top };
        Button annuler = new() { Text = "Annuler", Dock = DockStyle.Top };
        valider.Click += (s, e) =>
        {
            if (string.IsNullOrWhiteSpace(zone.Text))
            {
                MessageBox.Show("Sujet obligatoire.");
                return;
            }
            SujetValide = zone.Text.Trim();
            DialogResult = DialogResult.OK;
            Close();
        };
        annuler.Click += (s, e) => { DialogResult = DialogResult.Cancel; Close(); };
        Controls.Add(annuler);
        Controls.Add(valider);
        Controls.Add(zone);
    }
}

using System.Drawing;
using System.Windows.Forms;

ApplicationConfiguration.Initialize();
Application.Run(new FenetreHelpdesk());

public sealed class FenetreHelpdesk : Form
{
    private readonly TextBox saisie = new();
    private readonly Label retour = new();

    public FenetreHelpdesk()
    {
        Text = "Helpdesk — accueil";
        Width = 480;
        Height = 240;

        Label titre = new() { Text = "Sujet du ticket", Dock = DockStyle.Top, Height = 28 };
        saisie.Dock = DockStyle.Top;
        Button bouton = new() { Text = "Afficher", Dock = DockStyle.Top, Height = 35 };
        retour.Dock = DockStyle.Fill;
        retour.TextAlign = ContentAlignment.MiddleCenter;

        bouton.Click += (sender, args) =>
            retour.Text = string.IsNullOrWhiteSpace(saisie.Text)
                ? "Saisis un sujet."
                : $"Ticket : {saisie.Text.Trim()}";

        Controls.Add(retour);
        Controls.Add(bouton);
        Controls.Add(saisie);
        Controls.Add(titre);
    }
}

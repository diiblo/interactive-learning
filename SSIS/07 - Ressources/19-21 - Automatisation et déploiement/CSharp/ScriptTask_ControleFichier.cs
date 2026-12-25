// À coller dans le Script Task de Control Flow, à l'intérieur de ScriptMain.
// Ajouter using System; using System.IO; en haut du template VSTA.
// ReadOnlyVariables = User::FichierCourant,User::DossierEntree
public void Main()
{
    try
    {
        string fichier = Convert.ToString(Dts.Variables["User::FichierCourant"].Value);
        string dossier = Convert.ToString(Dts.Variables["User::DossierEntree"].Value);
        if (String.IsNullOrWhiteSpace(fichier) || String.IsNullOrWhiteSpace(dossier))
            throw new IOException("Paramètres de chemin absents.");
        string chemin = Path.GetFullPath(fichier);
        string racine = Path.GetFullPath(dossier).TrimEnd(Path.DirectorySeparatorChar)
                         + Path.DirectorySeparatorChar;
        if (!chemin.StartsWith(racine, StringComparison.OrdinalIgnoreCase))
            throw new IOException("Le fichier n'est pas dans le répertoire prévu.");
        if (!String.Equals(Path.GetExtension(chemin), ".csv", StringComparison.OrdinalIgnoreCase))
            throw new IOException("Extension autre que .csv");
        if (!File.Exists(chemin)) throw new FileNotFoundException("CSV absent", chemin);
        if (new FileInfo(chemin).Length == 0) throw new IOException("CSV de zéro octet.");
        Dts.TaskResult = (int)ScriptResults.Success;
    }
    catch (Exception ex)
    {
        Dts.Events.FireError(0, "ControleFichier", ex.Message, "", 0);
        Dts.TaskResult = (int)ScriptResults.Failure;
    }
}

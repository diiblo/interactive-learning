// À coller dans le Script Task de Control Flow, à l'intérieur de ScriptMain.
// Ajouter using System; using System.IO; using System.Security.Cryptography;
// ReadOnlyVariables = User::FichierCourant,User::DossierArchive
// Précondition: SQL_VerifierNombre a réussi ; pas de suppression ni d'écrasement.
public void Main()
{
    try
    {
        string fichier = Convert.ToString(Dts.Variables["User::FichierCourant"].Value);
        string archive = Convert.ToString(Dts.Variables["User::DossierArchive"].Value);
        if (String.IsNullOrWhiteSpace(fichier) || String.IsNullOrWhiteSpace(archive))
            throw new IOException("Chemin source/archives absent.");
        string source = Path.GetFullPath(fichier);
        string dossier = Path.GetFullPath(archive);
        string cible = Path.Combine(dossier, Path.GetFileName(source));
        if (String.Equals(source, cible, StringComparison.OrdinalIgnoreCase))
            throw new IOException("Archive identique au chemin source.");
        if (!File.Exists(source)) throw new FileNotFoundException("Source absente", source);
        Directory.CreateDirectory(dossier);
        if (!File.Exists(cible)) File.Copy(source, cible, false); // jamais overwrite
        string empreinteSource, empreinteArchive;
        using (SHA256 sha = SHA256.Create())
        using (FileStream fs = File.OpenRead(source))
            empreinteSource = BitConverter.ToString(sha.ComputeHash(fs));
        using (SHA256 sha = SHA256.Create())
        using (FileStream fs = File.OpenRead(cible))
            empreinteArchive = BitConverter.ToString(sha.ComputeHash(fs));
        if (!String.Equals(empreinteSource, empreinteArchive, StringComparison.Ordinal))
            throw new IOException("Archive différente de la source : intervention nécessaire.");
        Dts.TaskResult = (int)ScriptResults.Success;
    }
    catch (Exception ex)
    {
        Dts.Events.FireError(0, "CopierArchive", ex.Message, "", 0);
        Dts.TaskResult = (int)ScriptResults.Failure;
    }
}

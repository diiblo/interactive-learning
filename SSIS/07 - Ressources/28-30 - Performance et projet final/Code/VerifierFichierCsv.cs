// Utilitaire à intégrer au Script Task du LAB : méthode de validation, pas un package SSIS complet.
// Nécessite System, System.IO, System.Text.RegularExpressions.
using System;
using System.IO;
using System.Text.RegularExpressions;
public static class CheminCsvAutorise
{
    public static string Verifier(string repertoireApprouve, string candidat)
    {
        if (String.IsNullOrWhiteSpace(repertoireApprouve) || String.IsNullOrWhiteSpace(candidat))
            throw new ArgumentException("Paramètre manquant");
        string racine = Path.GetFullPath(repertoireApprouve)
            .TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;
        string chemin = Path.GetFullPath(candidat);
        if (!chemin.StartsWith(racine, StringComparison.OrdinalIgnoreCase))
            throw new InvalidOperationException("Emplacement non autorisé");
        string nom = Path.GetFileName(chemin);
        if (!Regex.IsMatch(nom, @"^taux_lot_[A-Za-z0-9_-]+\.csv$", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant))
            throw new InvalidOperationException("Nom de fichier non autorisé");
        if (!File.Exists(chemin))
            throw new FileNotFoundException("Fichier manquant");
        // ATTENTION : ce contrôle ne protège pas contre les reparse points/jonctions/symlinks
        // ni une substitution entre contrôle et ouverture. S'appuyer aussi sur les droits OS
        // et une zone d'entrée non modifiable par un utilisateur non fiable.
        return chemin;
    }
}

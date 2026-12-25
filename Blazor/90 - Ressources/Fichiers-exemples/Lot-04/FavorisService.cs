namespace BlazorLab.Services;

public sealed class FavorisService
{
    private readonly List<string> titres = [];
    public IReadOnlyList<string> Titres => titres.AsReadOnly();
    public event Action? Changements;

    public bool Ajouter(string titre)
    {
        if (string.IsNullOrWhiteSpace(titre)) return false;
        var propre = titre.Trim();
        if (titres.Contains(propre, StringComparer.OrdinalIgnoreCase)) return false;
        titres.Add(propre);
        Changements?.Invoke();
        return true;
    }

    public bool Supprimer(string titre)
    {
        var item = titres.FirstOrDefault(t => string.Equals(t, titre, StringComparison.OrdinalIgnoreCase));
        if (item is null) return false;
        titres.Remove(item);
        Changements?.Invoke();
        return true;
    }
}

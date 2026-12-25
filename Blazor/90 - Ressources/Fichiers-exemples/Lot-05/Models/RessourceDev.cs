namespace BlazorLab.Models;

public sealed class RessourceDev
{
    public int Id { get; set; }
    public string Titre { get; set; } = string.Empty;
    public string Categorie { get; set; } = string.Empty;
    public int DureeMinutes { get; set; }
}

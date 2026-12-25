namespace BlazorLab.Models;
public sealed class Categorie
{
    public int Id { get; set; }
    public required string Nom { get; set; }
    public List<Produit> Produits { get; set; } = [];
}

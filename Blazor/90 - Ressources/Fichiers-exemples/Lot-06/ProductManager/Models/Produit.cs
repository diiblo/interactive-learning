namespace BlazorLab.Models;
public sealed class Produit
{
    public int Id { get; set; }
    public required string Nom { get; set; }
    public decimal Prix { get; set; }
    public int Stock { get; set; }
    public int CategorieId { get; set; }
    public Categorie? Categorie { get; set; }
}

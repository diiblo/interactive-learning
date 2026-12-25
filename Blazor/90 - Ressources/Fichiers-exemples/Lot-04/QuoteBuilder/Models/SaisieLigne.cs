using System.ComponentModel.DataAnnotations;
namespace BlazorLab.Models;
public sealed class SaisieLigne
{
    [Range(1, 99, ErrorMessage = "Sélectionner un produit")]
    public int ProduitId { get; set; } = 1;
    [Range(1, 1000, ErrorMessage = "Quantité de 1 à 1000")]
    public int Quantite { get; set; } = 1;
}

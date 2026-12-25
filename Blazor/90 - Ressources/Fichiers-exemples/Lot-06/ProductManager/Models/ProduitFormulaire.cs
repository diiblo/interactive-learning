using System.ComponentModel.DataAnnotations;
namespace BlazorLab.Models;
public sealed class ProduitFormulaire
{
    public int Id { get; set; }
    [Required(ErrorMessage = "Le nom est obligatoire")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Entre 2 et 100 caractères")]
    public string Nom { get; set; } = "";
    [Range(typeof(decimal), "0.01", "1000000", ErrorMessage = "Le prix doit être positif")]
    public decimal Prix { get; set; } = 1m;
    [Range(0, 100000, ErrorMessage = "Le stock ne peut pas être négatif")]
    public int Stock { get; set; }
    [Range(1, int.MaxValue, ErrorMessage = "Sélectionne une catégorie")]
    public int CategorieId { get; set; }
}

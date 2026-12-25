using System.ComponentModel.DataAnnotations;
namespace BlazorLab.Models;

public sealed class ProduitEditModel
{
    public int Id { get; set; }
    [Required(ErrorMessage = "Nom obligatoire")]
    [StringLength(100, MinimumLength = 2)]
    public string Nom { get; set; } = "";
    [Range(typeof(decimal), "0.01", "1000000")]
    public decimal Prix { get; set; } = 1m;
    [Range(0, 100000)] public int Stock { get; set; }
    [Range(1, int.MaxValue, ErrorMessage = "Choisissez une catégorie")]
    public int CategorieId { get; set; }
}

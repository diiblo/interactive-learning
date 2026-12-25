using System.ComponentModel.DataAnnotations;

namespace BlazorLab.Models;
public sealed class ProfilContact
{
    [Required(ErrorMessage = "Le nom est obligatoire")]
    [StringLength(60, MinimumLength = 2)]
    public string Nom { get; set; } = "";

    [Required(ErrorMessage = "L'email est obligatoire")]
    [EmailAddress]
    public string Email { get; set; } = "";

    [Range(1, 20, ErrorMessage = "De 1 à 20 années")]
    public int Experience { get; set; } = 1;
}

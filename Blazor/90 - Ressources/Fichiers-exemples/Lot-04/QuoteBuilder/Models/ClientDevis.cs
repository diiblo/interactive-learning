using System.ComponentModel.DataAnnotations;
namespace BlazorLab.Models;
public sealed class ClientDevis
{
    [Required(ErrorMessage = "Le client est obligatoire")]
    [StringLength(80, MinimumLength = 2, ErrorMessage = "Entre 2 et 80 caractères")]
    public string Nom { get; set; } = "";

    [Required(ErrorMessage = "L'email est obligatoire")]
    [EmailAddress(ErrorMessage = "Adresse email incorrecte")]
    public string Email { get; set; } = "";
}

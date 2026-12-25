namespace BlazorLab.Models;
public sealed record LigneDevis(Guid Id, string NomProduit, decimal PrixUnitaireHT, int Quantite)
{
    public decimal TotalHT => PrixUnitaireHT * Quantite;
}

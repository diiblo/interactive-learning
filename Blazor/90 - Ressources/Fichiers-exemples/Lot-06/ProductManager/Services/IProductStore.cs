using BlazorLab.Models;
namespace BlazorLab.Services;

public sealed record ProduitLigne(int Id, string Nom, decimal Prix, int Stock,
                                  int CategorieId, string Categorie);
public sealed record CategorieOption(int Id, string Nom);
public interface IProductStore
{
    Task<IReadOnlyList<ProduitLigne>> ListerAsync();
    Task<IReadOnlyList<CategorieOption>> CategoriesAsync();
    Task<int> SauverAsync(ProduitFormulaire formulaire);
    Task<bool> SupprimerAsync(int id);
}

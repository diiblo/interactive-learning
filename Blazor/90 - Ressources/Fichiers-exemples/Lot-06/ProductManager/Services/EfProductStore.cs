using BlazorLab.Data;
using BlazorLab.Models;
using Microsoft.EntityFrameworkCore;
namespace BlazorLab.Services;

public sealed class EfProductStore(IDbContextFactory<ProductDbContext> factory)
    : IProductStore
{
    public async Task<IReadOnlyList<ProduitLigne>> ListerAsync()
    {
        await using var db = await factory.CreateDbContextAsync();
        return await db.Produits.AsNoTracking().OrderBy(p => p.Nom)
            .Select(p => new ProduitLigne(p.Id, p.Nom, p.Prix, p.Stock,
                p.CategorieId, p.Categorie!.Nom)).ToListAsync();
    }

    public async Task<IReadOnlyList<CategorieOption>> CategoriesAsync()
    {
        await using var db = await factory.CreateDbContextAsync();
        return await db.Categories.AsNoTracking().OrderBy(c => c.Nom)
            .Select(c => new CategorieOption(c.Id, c.Nom)).ToListAsync();
    }

    public async Task<int> SauverAsync(ProduitFormulaire f)
    {
        if (string.IsNullOrWhiteSpace(f.Nom) || f.Nom.Trim().Length < 2 ||
            f.Nom.Trim().Length > 100 || f.Prix <= 0 || f.Prix > 1000000 ||
            f.Stock < 0 || f.Stock > 100000 || f.CategorieId <= 0)
            throw new ArgumentException("Saisie invalide");

        await using var db = await factory.CreateDbContextAsync();
        if (!await db.Categories.AnyAsync(c => c.Id == f.CategorieId))
            throw new ArgumentException("Catégorie inconnue");
        if (f.Id == 0)
        {
            var p = new Produit { Nom = f.Nom.Trim(), Prix = f.Prix,
                                  Stock = f.Stock, CategorieId = f.CategorieId };
            db.Produits.Add(p);
            await db.SaveChangesAsync();
            return p.Id;
        }
        var existant = await db.Produits.FindAsync(f.Id)
            ?? throw new KeyNotFoundException("Le produit n'existe plus");
        existant.Nom = f.Nom.Trim();
        existant.Prix = f.Prix;
        existant.Stock = f.Stock;
        existant.CategorieId = f.CategorieId;
        await db.SaveChangesAsync();
        return existant.Id;
    }

    public async Task<bool> SupprimerAsync(int id)
    {
        await using var db = await factory.CreateDbContextAsync();
        var p = await db.Produits.FindAsync(id);
        if (p is null) return false;
        db.Produits.Remove(p);
        await db.SaveChangesAsync();
        return true;
    }
}

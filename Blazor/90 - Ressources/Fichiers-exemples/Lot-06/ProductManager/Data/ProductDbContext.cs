using BlazorLab.Models;
using Microsoft.EntityFrameworkCore;
namespace BlazorLab.Data;

public sealed class ProductDbContext(DbContextOptions<ProductDbContext> options)
    : DbContext(options)
{
    public DbSet<Produit> Produits => Set<Produit>();
    public DbSet<Categorie> Categories => Set<Categorie>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Categorie>(e =>
        {
            e.Property(c => c.Nom).HasMaxLength(80).IsRequired();
            e.HasData(new Categorie { Id = 1, Nom = "Logiciel" },
                      new Categorie { Id = 2, Nom = "Matériel" });
        });
        modelBuilder.Entity<Produit>(e =>
        {
            e.Property(p => p.Nom).HasMaxLength(100).IsRequired();
            e.Property(p => p.Prix).HasPrecision(18, 2);
            e.HasOne(p => p.Categorie).WithMany(c => c.Produits)
                .HasForeignKey(p => p.CategorieId)
                .OnDelete(DeleteBehavior.Restrict);
        });
    }
}

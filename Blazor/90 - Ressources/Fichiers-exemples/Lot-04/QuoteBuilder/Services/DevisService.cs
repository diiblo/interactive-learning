using BlazorLab.Models;

namespace BlazorLab.Services;

public sealed class DevisService
{
    public const decimal TauxTvaPedagogique = 0.20m;

    public IReadOnlyList<Produit> Produits { get; } = new List<Produit>
    {
        new(1, "Audit de site", 90m),
        new(2, "Support technique", 40m),
        new(3, "Formation C#", 150m)
    }.AsReadOnly();

    private readonly List<LigneDevis> lignes = [];
    public IReadOnlyList<LigneDevis> Lignes => lignes.AsReadOnly();
    public int RemisePourcent { get; private set; }

    public TotauxDevis Totaux
    {
        get
        {
            var sousTotal = lignes.Sum(l => l.TotalHT);
            var remise = Arrondir(sousTotal * RemisePourcent / 100m);
            var totalHt = sousTotal - remise;
            var tva = Arrondir(totalHt * TauxTvaPedagogique);
            return new(sousTotal, remise, totalHt, tva, totalHt + tva);
        }
    }

    public void Ajouter(int produitId, int quantite)
    {
        if (quantite is < 1 or > 1000)
            throw new ArgumentOutOfRangeException(nameof(quantite));
        var produit = Produits.FirstOrDefault(p => p.Id == produitId)
            ?? throw new ArgumentException("Produit inconnu", nameof(produitId));
        lignes.Add(new LigneDevis(Guid.NewGuid(), produit.Nom, produit.PrixUnitaireHT, quantite));
    }

    public bool Supprimer(Guid id)
    {
        var ligne = lignes.FirstOrDefault(l => l.Id == id);
        if (ligne is null) return false;
        return lignes.Remove(ligne);
    }

    public void DefinirRemise(int taux)
    {
        if (taux is < 0 or > 30)
            throw new ArgumentOutOfRangeException(nameof(taux));
        RemisePourcent = taux;
    }

    private static decimal Arrondir(decimal montant) =>
        Math.Round(montant, 2, MidpointRounding.AwayFromZero);
}

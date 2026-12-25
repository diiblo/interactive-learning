using BlazorLab.Models;

namespace BlazorLab.Services;
public sealed class InMemoryResourceRepository : IResourceRepository
{
    private readonly List<RessourceDev> _items = new()
    {
        new() { Id = 1, Titre = "Razor", Categorie = "Blazor", DureeMinutes = 25 },
        new() { Id = 2, Titre = "DI", Categorie = "C#", DureeMinutes = 35 }
    };
    public IReadOnlyList<RessourceDev> GetAll() => _items.ToList();
    public bool Add(RessourceDev item)
    {
        if (_items.Any(x => x.Id == item.Id)) return false;
        _items.Add(item);
        return true;
    }
    public bool Remove(int id) => _items.RemoveAll(x => x.Id == id) > 0;
}

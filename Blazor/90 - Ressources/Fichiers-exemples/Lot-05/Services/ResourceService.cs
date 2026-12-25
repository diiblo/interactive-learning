using BlazorLab.Models;

namespace BlazorLab.Services;
public sealed class ResourceService(IResourceRepository repository) : IResourceService
{
    public IReadOnlyList<RessourceDev> List() => repository.GetAll();

    public (bool Success, string Message) Add(string titre, string categorie, int dureeMinutes)
    {
        if (string.IsNullOrWhiteSpace(titre)) return (false, "Le titre est obligatoire.");
        if (dureeMinutes is < 1 or > 600)
            return (false, "Durée comprise entre 1 et 600 minutes.");

        int id = repository.GetAll().Select(x => x.Id).DefaultIfEmpty(0).Max() + 1;
        bool ok = repository.Add(new RessourceDev
        {
            Id = id,
            Titre = titre.Trim(),
            Categorie = categorie.Trim(),
            DureeMinutes = dureeMinutes
        });
        return ok ? (true, "Ressource ajoutée.") : (false, "Identifiant déjà utilisé.");
    }

    public bool Delete(int id) => repository.Remove(id);
}

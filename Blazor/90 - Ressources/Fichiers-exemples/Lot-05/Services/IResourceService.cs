using BlazorLab.Models;

namespace BlazorLab.Services;
public interface IResourceService
{
    IReadOnlyList<RessourceDev> List();
    (bool Success, string Message) Add(string titre, string categorie, int dureeMinutes);
    bool Delete(int id);
}

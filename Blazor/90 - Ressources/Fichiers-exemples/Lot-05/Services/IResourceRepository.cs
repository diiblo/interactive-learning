using BlazorLab.Models;

namespace BlazorLab.Services;
public interface IResourceRepository
{
    IReadOnlyList<RessourceDev> GetAll();
    bool Add(RessourceDev item);
    bool Remove(int id);
}

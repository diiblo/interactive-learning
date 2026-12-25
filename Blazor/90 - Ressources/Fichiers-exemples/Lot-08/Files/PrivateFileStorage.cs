using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Components.Forms;

namespace IdentityLab.Services;

// Exemple pédagogique local. Prévoir en production une validation du contenu,
// quotas, antivirus si nécessaire, métadonnées et contrôle d'accès par utilisateur.
public sealed class PrivateFileStorage(IWebHostEnvironment env)
{
    public const long MaxBytes = 1_048_576;

    public async Task<string> SaveTextAsync(IBrowserFile source, CancellationToken ct = default)
    {
        if (source.Size > MaxBytes ||
            !string.Equals(Path.GetExtension(source.Name), ".txt", StringComparison.OrdinalIgnoreCase))
            throw new InvalidDataException("Type ou taille refusé.");

        string directory = Path.Combine(env.ContentRootPath, "PrivateUploads");
        Directory.CreateDirectory(directory);
        string storedName = Path.GetRandomFileName();
        string target = Path.Combine(directory, storedName);
        try
        {
            await using var output = new FileStream(target, FileMode.CreateNew, FileAccess.Write, FileShare.None);
            await source.OpenReadStream(MaxBytes, ct).CopyToAsync(output, ct);
            return storedName; // Ne pas exposer le chemin physique au navigateur.
        }
        catch
        {
            if (File.Exists(target)) File.Delete(target);
            throw;
        }
    }
}

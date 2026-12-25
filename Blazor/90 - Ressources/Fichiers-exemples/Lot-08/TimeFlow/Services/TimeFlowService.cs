using System.Security.Claims;
using IdentityLab.TimeFlow.Data;
using IdentityLab.TimeFlow.Models;
using Microsoft.AspNetCore.Components.Authorization;
using Microsoft.EntityFrameworkCore;
namespace IdentityLab.TimeFlow.Services;

// Service destiné aux composants Interactive Server du projet IdentityLab.
// L'identité vient du principal authentifié côté serveur, jamais du formulaire.
public sealed class TimeFlowService(
    IDbContextFactory<TimeFlowDbContext> dbFactory,
    AuthenticationStateProvider authenticationStateProvider,
    ILogger<TimeFlowService> logger)
{
    private async Task<string> CurrentIdAsync()
    {
        var state = await authenticationStateProvider.GetAuthenticationStateAsync();
        var user = state.User;
        if (user.Identity?.IsAuthenticated != true)
            throw new UnauthorizedAccessException("Connexion requise.");
        return user.FindFirstValue(ClaimTypes.NameIdentifier)
            ?? throw new UnauthorizedAccessException("Identifiant manquant.");
    }

    public async Task<List<TimeProject>> MyProjectsAsync()
    {
        var owner = await CurrentIdAsync();
        await using var db = await dbFactory.CreateDbContextAsync();
        return await db.Projects.AsNoTracking().Where(p => p.OwnerId == owner)
            .OrderBy(p => p.Name).ToListAsync();
    }

    public async Task AddProjectAsync(string name)
    {
        var owner = await CurrentIdAsync();
        name = name.Trim();
        if (name.Length is < 1 or > 100) throw new ArgumentException("Nom requis (100 caractères maximum).");
        await using var db = await dbFactory.CreateDbContextAsync();
        db.Projects.Add(new TimeProject { Name = name, OwnerId = owner });
        await db.SaveChangesAsync();
        logger.LogInformation("Projet de suivi ajouté");
    }

    public async Task AddEntryAsync(Guid projectId, DateOnly day, int minutes, string note)
    {
        var owner = await CurrentIdAsync();
        if (minutes is < 1 or > 1440) throw new ArgumentException("Durée entre 1 et 1440 minutes.");
        if (note.Length > 300) throw new ArgumentException("Note trop longue.");
        await using var db = await dbFactory.CreateDbContextAsync();
        bool mine = await db.Projects.AnyAsync(p => p.Id == projectId && p.OwnerId == owner);
        if (!mine) throw new UnauthorizedAccessException("Projet inaccessible.");
        db.TimeEntries.Add(new TimeEntry {
            ProjectId = projectId, OwnerId = owner, Day = day,
            Minutes = minutes, Note = note
        });
        await db.SaveChangesAsync();
        logger.LogInformation("Temps saisi dans un projet autorisé");
    }

    public async Task<List<TimeEntry>> MyEntriesAsync()
    {
        var owner = await CurrentIdAsync();
        await using var db = await dbFactory.CreateDbContextAsync();
        return await db.TimeEntries.AsNoTracking()
            .Where(e => e.OwnerId == owner && e.Project.OwnerId == owner)
            .OrderByDescending(e => e.Day).ToListAsync();
    }

    public async Task DeleteEntryAsync(Guid id)
    {
        var owner = await CurrentIdAsync();
        await using var db = await dbFactory.CreateDbContextAsync();
        var entry = await db.TimeEntries.SingleOrDefaultAsync(e =>
            e.Id == id && e.OwnerId == owner && e.Project.OwnerId == owner);
        if (entry is null) throw new UnauthorizedAccessException("Saisie inaccessible.");
        db.TimeEntries.Remove(entry);
        await db.SaveChangesAsync();
    }
}

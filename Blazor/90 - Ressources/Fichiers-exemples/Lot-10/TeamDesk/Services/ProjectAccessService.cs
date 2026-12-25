using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using TeamDesk.Data;
using TeamDesk.Domain;

namespace TeamDesk.Services;

public sealed record TaskRow(Guid Id, Guid ProjectId, string Title, WorkStatus Status);

// À appeler depuis le code serveur avec le ClaimsPrincipal de la session authentifiée.
// Ne pas accepter un userId arbitraire fourni par un formulaire/API client.
public sealed class ProjectAccessService(IDbContextFactory<TeamDeskDbContext> factory)
{
    private static string AuthenticatedUserId(ClaimsPrincipal principal)
    {
        if (principal.Identity?.IsAuthenticated != true)
            throw new UnauthorizedAccessException("Connexion requise.");
        return principal.FindFirstValue(ClaimTypes.NameIdentifier)
            ?? throw new UnauthorizedAccessException("Identité introuvable.");
    }

    public async Task<Guid> CreateProjectAsync(
        ClaimsPrincipal user, string name, CancellationToken ct = default)
    {
        var userId = AuthenticatedUserId(user);
        name = name.Trim();
        if (name.Length is < 3 or > 120)
            throw new ArgumentException("Le nom doit faire de 3 à 120 caractères.");
        await using var db = await factory.CreateDbContextAsync(ct);
        var project = new TeamProject { Name = name, CreatedByUserId = userId };
        db.Projects.Add(project);
        db.Memberships.Add(new ProjectMembership {
            ProjectId = project.Id, UserId = userId, Role = ProjectRole.Manager
        });
        db.Activities.Add(new ActivityEvent {
            ProjectId = project.Id, ActorUserId = userId, Action = "ProjectCreated",
            Details = "Création du projet"
        });
        await db.SaveChangesAsync(ct);
        return project.Id;
    }

    public async Task<List<TaskRow>> GetMyTasksAsync(
        ClaimsPrincipal user, int pageIndex = 0, int pageSize = 20,
        CancellationToken ct = default)
    {
        var userId = AuthenticatedUserId(user);
        if (pageIndex < 0 || pageSize < 1 || pageSize > 100)
            throw new ArgumentOutOfRangeException(nameof(pageIndex),
                "Pagination invalide (page >= 0, taille 1 à 100).");
        await using var db = await factory.CreateDbContextAsync(ct);
        return await db.WorkItems.AsNoTracking()
            .Where(task => db.Memberships.Any(m =>
                m.ProjectId == task.ProjectId && m.UserId == userId))
            .OrderBy(task => task.Title).ThenBy(task => task.Id)
            .Skip(pageIndex * pageSize).Take(pageSize)
            .Select(task => new TaskRow(task.Id, task.ProjectId, task.Title, task.Status))
            .ToListAsync(ct);
    }

    public async Task<Guid> CreateTaskAsync(ClaimsPrincipal user, Guid projectId,
        string title, string? assigneeId, CancellationToken ct = default)
    {
        var userId = AuthenticatedUserId(user);
        title = title.Trim();
        if (title.Length is < 3 or > 160)
            throw new ArgumentException("Le titre doit faire de 3 à 160 caractères.");

        await using var db = await factory.CreateDbContextAsync(ct);
        bool mayWrite = await db.Memberships.AnyAsync(m =>
            m.ProjectId == projectId && m.UserId == userId &&
            (m.Role == ProjectRole.Contributor || m.Role == ProjectRole.Manager), ct);
        if (!mayWrite) throw new UnauthorizedAccessException("Accès interdit.");

        // Seul un responsable peut affecter une tâche à quelqu'un.
        if (assigneeId is not null)
        {
            bool isManager = await db.Memberships.AnyAsync(m =>
                m.ProjectId == projectId && m.UserId == userId &&
                m.Role == ProjectRole.Manager, ct);
            bool assigneeIsMember = await db.Memberships.AnyAsync(m =>
                m.ProjectId == projectId && m.UserId == assigneeId, ct);
            if (!isManager || !assigneeIsMember)
                throw new UnauthorizedAccessException("Affectation interdite.");
        }

        var task = new WorkItem {
            ProjectId = projectId, Title = title, AssignedToUserId = assigneeId
        };
        db.WorkItems.Add(task);
        db.Activities.Add(new ActivityEvent {
            ProjectId = projectId, ActorUserId = userId,
            Action = "TaskCreated", Details = task.Id.ToString()
        });
        await db.SaveChangesAsync(ct);
        return task.Id;
    }

    public async Task ChangeStatusAsync(ClaimsPrincipal user, Guid taskId,
        WorkStatus status, CancellationToken ct = default)
    {
        var userId = AuthenticatedUserId(user);
        if (!Enum.IsDefined(status)) throw new ArgumentException("État invalide.");
        await using var db = await factory.CreateDbContextAsync(ct);
        var task = await db.WorkItems.SingleOrDefaultAsync(t => t.Id == taskId &&
            db.Memberships.Any(m => m.ProjectId == t.ProjectId &&
                m.UserId == userId &&
                (m.Role == ProjectRole.Manager || m.Role == ProjectRole.Contributor)), ct);
        if (task is null) throw new UnauthorizedAccessException("Tâche introuvable ou interdite.");
        var before = task.Status;
        task.Status = status;
        db.Activities.Add(new ActivityEvent {
            ProjectId = task.ProjectId, ActorUserId = userId,
            Action = "StatusChanged", Details = $"{taskId}: {before} -> {status}"
        });
        await db.SaveChangesAsync(ct);
    }
}

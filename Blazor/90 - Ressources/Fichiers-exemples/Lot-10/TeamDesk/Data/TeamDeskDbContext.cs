using Microsoft.EntityFrameworkCore;
using TeamDesk.Domain;

namespace TeamDesk.Data;

public sealed class TeamDeskDbContext(DbContextOptions<TeamDeskDbContext> options)
    : DbContext(options)
{
    public DbSet<TeamProject> Projects => Set<TeamProject>();
    public DbSet<ProjectMembership> Memberships => Set<ProjectMembership>();
    public DbSet<WorkItem> WorkItems => Set<WorkItem>();
    public DbSet<ActivityEvent> Activities => Set<ActivityEvent>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);
        builder.Entity<ProjectMembership>()
            .HasKey(m => new { m.ProjectId, m.UserId });
        builder.Entity<ProjectMembership>()
            .HasOne<TeamProject>().WithMany()
            .HasForeignKey(m => m.ProjectId)
            .OnDelete(DeleteBehavior.Cascade);
        builder.Entity<WorkItem>()
            .HasOne<TeamProject>().WithMany()
            .HasForeignKey(t => t.ProjectId)
            .OnDelete(DeleteBehavior.Cascade);
        builder.Entity<ActivityEvent>()
            .HasOne<TeamProject>().WithMany()
            .HasForeignKey(e => e.ProjectId)
            .OnDelete(DeleteBehavior.Cascade);
        builder.Entity<WorkItem>().HasIndex(t => new { t.ProjectId, t.Status });
        builder.Entity<ActivityEvent>().HasIndex(e => new { e.ProjectId, e.CreatedUtc });
    }
}

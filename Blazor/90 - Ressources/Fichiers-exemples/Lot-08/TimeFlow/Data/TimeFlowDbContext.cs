using IdentityLab.TimeFlow.Models;
using Microsoft.EntityFrameworkCore;
namespace IdentityLab.TimeFlow.Data;
public sealed class TimeFlowDbContext(DbContextOptions<TimeFlowDbContext> options) : DbContext(options)
{
    public DbSet<TimeProject> Projects => Set<TimeProject>();
    public DbSet<TimeEntry> TimeEntries => Set<TimeEntry>();
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TimeProject>()
            .HasMany(p => p.Entries).WithOne(e => e.Project)
            .HasForeignKey(e => e.ProjectId)
            .OnDelete(DeleteBehavior.Cascade);
        modelBuilder.Entity<TimeProject>().HasIndex(p => p.OwnerId);
        modelBuilder.Entity<TimeEntry>().HasIndex(e => new { e.OwnerId, e.Day });
    }
}

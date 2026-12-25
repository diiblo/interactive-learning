using System.ComponentModel.DataAnnotations;
namespace IdentityLab.TimeFlow.Models;
public sealed class TimeProject
{
    public Guid Id { get; set; } = Guid.NewGuid();
    [Required, MaxLength(100)] public string Name { get; set; } = "";
    [Required] public string OwnerId { get; set; } = "";
    public List<TimeEntry> Entries { get; set; } = new();
}

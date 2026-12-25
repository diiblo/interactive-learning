using System.ComponentModel.DataAnnotations;
namespace IdentityLab.TimeFlow.Models;
public sealed class TimeEntry
{
    public Guid Id { get; set; } = Guid.NewGuid();
    [Required] public Guid ProjectId { get; set; }
    [Required] public string OwnerId { get; set; } = "";
    public DateOnly Day { get; set; } = DateOnly.FromDateTime(DateTime.Today);
    [Range(1, 1440)] public int Minutes { get; set; }
    [MaxLength(300)] public string Note { get; set; } = "";
    public TimeProject Project { get; set; } = null!;
}

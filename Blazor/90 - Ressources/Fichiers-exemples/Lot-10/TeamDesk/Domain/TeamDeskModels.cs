using System.ComponentModel.DataAnnotations;

namespace TeamDesk.Domain;

public enum ProjectRole { Reader = 0, Contributor = 1, Manager = 2 }
public enum WorkStatus { Todo = 0, InProgress = 1, Done = 2 }

public sealed class TeamProject
{
    public Guid Id { get; set; } = Guid.NewGuid();
    [Required, StringLength(120, MinimumLength = 3)]
    public string Name { get; set; } = "";
    public string Description { get; set; } = "";
    public string CreatedByUserId { get; set; } = "";
    public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow;
}

public sealed class ProjectMembership
{
    public Guid ProjectId { get; set; }
    public string UserId { get; set; } = "";
    public ProjectRole Role { get; set; }
}

public sealed class WorkItem
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ProjectId { get; set; }
    [Required, StringLength(160, MinimumLength = 3)]
    public string Title { get; set; } = "";
    public string Description { get; set; } = "";
    public WorkStatus Status { get; set; } = WorkStatus.Todo;
    public string? AssignedToUserId { get; set; }
    public DateTimeOffset? DueUtc { get; set; }
    public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow;
}

public sealed class ActivityEvent
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ProjectId { get; set; }
    public string ActorUserId { get; set; } = "";
    public string Action { get; set; } = "";
    public string Details { get; set; } = "";
    public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow;
}

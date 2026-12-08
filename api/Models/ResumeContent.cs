using System.ComponentModel.DataAnnotations;

namespace api.Models;

public class ResumeContent
{
    [Required]
    [StringLength(100)]
    public string Name { get; init; } = string.Empty;

    [StringLength(2000)]
    public string Description { get; init; } = string.Empty;

    [Required]
    public ResumeCoordonate Coordonate { get; init; } = new();

    [Required]
    public List<Project> Projects { get; init; } = [];

    [Required]
    public List<Career> Careers { get; init; } = [];

    [Required]
    public List<Degree> Degrees { get; init; } = [];

    [Required]
    public List<Skill> Skills { get; init; } = [];

    [Required]
    public ResumeStyle Style { get; init; } = ResumeStyle.Classic;
}
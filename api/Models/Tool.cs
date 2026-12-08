using System.ComponentModel.DataAnnotations;

namespace api.Models;

/// <summary>
/// Tools like Power BI, Apache Superset, etc..
/// </summary>
public class Tool
{
    public Guid Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [MaxLength(500)]
    public string Description { get; set; } = string.Empty;
}
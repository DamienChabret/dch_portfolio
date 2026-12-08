using System.ComponentModel.DataAnnotations;

namespace api.Models;

public class Degree
{
    public Guid Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [MaxLength(1000)]
    public string Description { get; set; } = string.Empty;

    [Required]
    public DateTime DateObtained { get; set; }
}
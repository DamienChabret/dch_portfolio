using System.ComponentModel.DataAnnotations;

namespace api.Models;

public class ContactMessage
{
    [Required]
    [StringLength(100, MinimumLength = 2)]
    public string Identity { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [StringLength(254)]
    public string Email { get; set; } = string.Empty;

    [Required]
    [StringLength(150, MinimumLength = 3)]
    public string Subject { get; set; } = string.Empty;

    [Required]
    [StringLength(5000, MinimumLength = 10)]
    public string Message { get; set; } = string.Empty;
}

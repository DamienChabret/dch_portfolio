using System.ComponentModel.DataAnnotations;

namespace api.Models;

public class ResumeCoordonate
{
    [EmailAddress]
    [MaxLength(254)]
    public string Email { get; init; } = string.Empty;

    [MaxLength(50)]
    public string City { get; init; } = string.Empty;

    [MaxLength(250)]
    public string Website { get; init; } = string.Empty;

    [MaxLength(100)]
    public string WebsiteLabel { get; init; } = string.Empty;

    [MaxLength(100)]
    public string Linkedin { get; init; } = string.Empty;

    [MaxLength(100)]
    public string Github { get; init; } = string.Empty;

    [MaxLength(20)]
    public string ZipCode { get; init; } = string.Empty;

    [MaxLength(30)]
    public string PhoneNumber { get; init; } = string.Empty;
}
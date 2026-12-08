using System.ComponentModel.DataAnnotations;

namespace api.Models
{
    public class Career : IValidatableObject
    {
        public Guid Id { get; set; }

        [Required]
        [MaxLength(25)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string ShortDescription { get; set; } = string.Empty;

        [Required]
        [MaxLength(1000)]
        public string Description { get; set; } = string.Empty;

        /// <summary>
        /// Enterprise, school, etc..
        /// </summary>
        [Required]
        [MaxLength(250)]
        public string Place { get; set; } = string.Empty;

        [Required]
        public DateTime BeginDate { get; set; }

        public DateTime? EndDate { get; set; }

        [Required]
        public ContextType Context { get; set; }

        public ICollection<Tool> Tools { get; set; } = new List<Tool>();

        public ICollection<Skill> Skills { get; set; } = new List<Skill>();

        public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
        {
            if (EndDate.HasValue && EndDate.Value.Date < BeginDate.Date)
            {
                yield return new ValidationResult(
                    "La date de fin doit être égale ou postérieure à la date de début.",
                    [nameof(EndDate)]);
            }
        }
    }
}

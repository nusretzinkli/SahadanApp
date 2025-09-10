using System.ComponentModel.DataAnnotations;

namespace Sahadan.Core.DTOs
{
    public class CreateLeagueDto
    {
        [Required(ErrorMessage = "League name is required")]
        [StringLength(100, ErrorMessage = "League name must be at most 100 characters")]
        public string LeagueName { get; set; }

        [Range(1, 1_000_000_000, ErrorMessage = "Value must be greater than 0")]
        public decimal Value { get; set; }

        public string? ImagePath { get; set; }
    }
}

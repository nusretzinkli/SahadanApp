using System.ComponentModel.DataAnnotations;

namespace Sahadan.Core.DTOs
{
    public class CreateTeamDto
    {
        [Required(ErrorMessage = "Team name is required")]
        [StringLength(100, ErrorMessage = "Team name must be at most 100 characters")]
        public string TeamName { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "LeagueId must be a positive number")]
        public int LeagueId { get; set; }

        public string? ImagePath { get; set; }
    }
}

using System.ComponentModel.DataAnnotations;

namespace Sahadan.Core.DTOs
{
    public class PlayerTransferDto
    {
        [Required(ErrorMessage = "PlayerId is required")]
        [Range(1, int.MaxValue, ErrorMessage = "PlayerId must be a positive number")]
        public int PlayerId { get; set; }

        [Required(ErrorMessage = "TargetTeamId is required")]
        [Range(1, int.MaxValue, ErrorMessage = "TargetTeamId must be a positive number")]
        public int TargetTeamId { get; set; }
    }
}

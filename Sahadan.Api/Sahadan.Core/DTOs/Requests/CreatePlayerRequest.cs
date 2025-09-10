using Microsoft.AspNetCore.Http;
using Sahadan.Core.Enums;
using System.ComponentModel.DataAnnotations;

namespace Sahadan.Core.DTOs.Requests
{
    public class CreatePlayerRequest
    {
        [Required(ErrorMessage = "Player name is required")]
        [StringLength(100, ErrorMessage = "Player name must be at most 100 characters")]
        public string Name { get; set; }

        [Required(ErrorMessage = "At least one position is required")]
        [MinLength(1, ErrorMessage = "At least one position must be specified")]
        public List<Position> Positions { get; set; }

        [Range(0, 1_000_000, ErrorMessage = "Salary must be between 0 and 1,000,000")]
        public decimal Salary { get; set; }

        public int? TeamId { get; set; }

        public IFormFile? Image { get; set; }
    }
}
//[Required(ErrorMessage = "Player name is required")]
//[MaxLength(100)]
//public string Name { get; set; }

//[Required]
//public List<Position> Positions { get; set; }

//[Range(0, 1_000_000)]
//public decimal Salary { get; set; }

//public int? TeamId { get; set; }

//public IFormFile? Image { get; set; }
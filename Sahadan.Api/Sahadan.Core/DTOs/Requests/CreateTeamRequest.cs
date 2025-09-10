using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Sahadan.Core.DTOs.Requests
{
    public class CreateTeamRequest
    {
        [Required(ErrorMessage = "Team name is required")]
        [StringLength(100, ErrorMessage = "Team name must be at most 100 characters")]
        public string TeamName { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "LeagueId must be a positive number")]
        public int LeagueId { get; set; }

        public IFormFile? Image { get; set; }
    }
}

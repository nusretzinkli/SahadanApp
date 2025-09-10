using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Sahadan.Core.DTOs.Requests
{
    public class CreateLeagueRequest
    {
        [Required(ErrorMessage = "League name is required")]
        [StringLength(100, ErrorMessage = "League name must be at most 100 characters")]
        public string LeagueName { get; set; }

        [Range(1, 1_000_000_000, ErrorMessage = "Value must be greater than 0")]
        public decimal Value { get; set; }

        public IFormFile? Image { get; set; }
    }
}

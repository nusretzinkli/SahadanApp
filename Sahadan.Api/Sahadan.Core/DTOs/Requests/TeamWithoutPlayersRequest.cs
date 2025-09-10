using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Sahadan.Core.DTOs.Requests
{
    public class TeamWithoutPlayersRequest
    {
        public int TeamId { get; set; }
        public string TeamName { get; set; }

        public IFormFile? Image { get; set; }
    }
}

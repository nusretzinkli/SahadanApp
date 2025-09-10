using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Sahadan.Core.DTOs.Requests
{
    internal class LeagueWithTeamsOnlyRequest
    {
        public int LeagueId { get; set; }
        public string LeagueName { get; set; }
        public List<TeamDtoWithoutPlayers> Teams { get; set; }

        public IFormFile? Image { get; set; }
    }
}

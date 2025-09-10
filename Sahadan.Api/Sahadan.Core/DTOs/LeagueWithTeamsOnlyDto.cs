using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Sahadan.Core.DTOs
{
    public class LeagueWithTeamsOnlyDto
    {
        public int LeagueId { get; set; }
        public string LeagueName { get; set; }
        public List<TeamDtoWithoutPlayers> Teams { get; set; }

        public ImageDto? Image { get; set; }
    }
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Sahadan.Core.DTOs
{
    public class LeagueDto
    {
        public int LeagueId { get; set; }
        public string LeagueName { get; set; }
        public List<TeamDto> Teams { get; set; }

        public ImageDto Image { get; set; }
    }
}

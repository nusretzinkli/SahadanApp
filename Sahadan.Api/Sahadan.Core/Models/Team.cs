using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Sahadan.Core.Models
{

    public class Team
    {
        public int TeamId { get; set; }

        public string TeamName { get; set; }

        public int LeagueId { get; set; }
        public League League { get; set; }

        public ICollection<Player> Players { get; set; } = new List<Player>();

        public string ImagePath { get; set; }
    }


}

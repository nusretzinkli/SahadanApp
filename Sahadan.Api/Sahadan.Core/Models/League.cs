using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
namespace Sahadan.Core.Models
{
    public class League
    {
        public int LeagueId { get; set; }

        public string LeagueName { get; set; }

        public decimal Value { get; set; }

        public ICollection<Team> Teams { get; set; } =  new List<Team>();

        public string ImagePath { get; set; }
    }

}

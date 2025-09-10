using Sahadan.Core.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
namespace Sahadan.Core.Models
{
    public class Player
    {
        public int Id { get; set; }

        public string Name { get; set; }

        public List<Position> Positions { get; set; } = new();

        public decimal Salary { get; set; }

        public int? TeamId { get; set; }
        public Team? Team { get; set; }

        public string ImagePath { get; set; }
    }

}

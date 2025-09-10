using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Sahadan.Core.DTOs
{
    public class TeamDtoWithoutPlayers
    {
        public int TeamId { get; set; }
        public string TeamName { get; set; }

        public ImageDto Image { get; set; }
    }
}

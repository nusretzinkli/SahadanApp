using Sahadan.Core.Enums;

namespace Sahadan.Core.DTOs
{
    public class PlayerDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public List<Position> Positions { get; set; }
        public string? TeamName { get; set; }

        public ImageDto Image { get; set; }
    }
}

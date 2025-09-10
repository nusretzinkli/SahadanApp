using Sahadan.Core.DTOs;

namespace Sahadan.Core.Services
{
    public interface ITeamService
    {
        Task<IEnumerable<TeamDto>> GetAllTeamAsync();
        Task<IEnumerable<TeamDtoWithoutPlayers>> GetAllOnlyTeamsAsync();
        Task<TeamDto> GetByIdAsync(int id);
        Task<TeamDtoWithoutPlayers> GetByIdWithoutPlayersAsync(int id);
        Task CreateAsync(CreateTeamDto dto);
        Task DeleteAsync(int id);
    }
}

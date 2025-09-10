using Sahadan.Core.DTOs;

namespace Sahadan.Core.Services
{
    public interface ILeagueService
    {
        Task<LeagueDto> GetAllLeagueByIdAsync(int leagueId);
        Task<LeagueWithTeamsOnlyDto> GetAllByIdLeagueWithoutPlayersAsync(int leagueId);
        Task<IEnumerable<LeagueDto>> GetAllLeagueAsync();

        //Task<List<LeagueDto>> SearchByLeagueNameAsync(string name);
        Task<IEnumerable<LeagueWithTeamsOnlyDto>> GetAllLeagueWithoutPlayersAsync();
        //Task<LeagueWithTeamsOnlyDto> GetByIdAsync(int id);
        Task CreateAsync(CreateLeagueDto dto);
        Task DeleteAsync(int id);
    }
}

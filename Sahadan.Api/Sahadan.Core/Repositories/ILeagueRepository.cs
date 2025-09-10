using Sahadan.Core.Models;

namespace Sahadan.Core.Repositories
{
    public interface ILeagueRepository : IGenericRepository<League>
    {
        Task<League?> GetAllLeagueByIdRepoAsync(int id);
        Task<League?> GetAllByIdLeagueWithoutPlayersRepoAsync(int id);
        Task<League?> GetLeagueByIdWithTeamsAsync(int id);
        Task<IEnumerable<League>> GetAllLeagueRepoAsync();
        Task<IEnumerable<League>> GetAllLeagueWithoutPlayersRepoAsync();

        Task<bool> ExistsAsync(int id); 
    }
}

using Sahadan.Core.Models;

namespace Sahadan.Core.Repositories
{
    public interface ITeamRepository : IGenericRepository<Team>
    {
        Task<Team?> GetTeamWithPlayersAsync(int id);
        Task<IEnumerable<Team>> GetAllWithPlayersAsync();
        Task<IEnumerable<Team>> GetAllTeamWithoutPlayersAsync();
        Task<Team?> GetByIdWithoutPlayersRepoAsync(int id);
        Task<bool> ExistsAsync(int id); 
    }
}

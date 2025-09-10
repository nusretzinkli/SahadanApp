using Sahadan.Core.Models;

namespace Sahadan.Core.Repositories
{
    public interface IPlayerRepository : IGenericRepository<Player>
    {
        Task<IEnumerable<Player>> GetAllsPlayerAsync();
        Task<Player?> GetPlayerWithTeamAsync(int id);
        Task<IEnumerable<Player>> GetAllWithTeamsAsync();

        Task<List<Player>> SearchByPlayerNameRepoAsync(string name);
    }
}

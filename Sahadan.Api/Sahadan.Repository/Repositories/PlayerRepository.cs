using Microsoft.EntityFrameworkCore;
using Sahadan.Core.Models;
using Sahadan.Core.Repositories;

namespace Sahadan.Repository.Repositories
{
    public class PlayerRepository : GenericRepository<Player>, IPlayerRepository
    {
        public PlayerRepository(SahadanDbContext context) : base(context) { }
        
        public async Task<IEnumerable<Player>> GetAllsPlayerAsync()
        {
            return await _context.Players
                .Include(p => p.Team)
                .ToListAsync();
        }
        public async Task<IEnumerable<Player>> GetAllWithTeamsAsync()
        {
            return await _context.Players.Include(p => p.Team).ToListAsync();
        }

        public async Task<Player?> GetPlayerWithTeamAsync(int id)
        {
            return await _context.Players.Include(p => p.Team).FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<List<Player>> SearchByPlayerNameRepoAsync(string name)
        {
            return await _context.Players
                .Where(p => p.Name.ToLower().Contains(name.ToLower()))
                .ToListAsync();
        }
    }
}

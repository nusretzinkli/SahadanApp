using Microsoft.EntityFrameworkCore;
using Sahadan.Core.Models;
using Sahadan.Core.Repositories;

namespace Sahadan.Repository.Repositories
{
    public class TeamRepository : GenericRepository<Team>, ITeamRepository
    {
        public TeamRepository(SahadanDbContext context) : base(context) { }

        public async Task<IEnumerable<Team>> GetAllWithPlayersAsync()
        {
            return await _context.Teams.Include(t => t.Players).ToListAsync();
        }

        public async Task<IEnumerable<Team>> GetAllTeamWithoutPlayersAsync()
        {
            return await _context.Teams.ToListAsync();
        }

        public async Task<Team?> GetTeamWithPlayersAsync(int id)
        {
            return await _context.Teams.Include(t => t.Players).FirstOrDefaultAsync(t => t.TeamId == id);
        }

        public async Task<Team?> GetByIdWithoutPlayersRepoAsync(int id)
        {
            return await _context.Teams.FirstOrDefaultAsync(t => t.TeamId == id);
        }

        public async Task<bool> ExistsAsync(int id)
        {
            return await _context.Teams.AnyAsync(t => t.TeamId == id);
        }


    }
}

using Microsoft.EntityFrameworkCore;
using Sahadan.Core.Models;
using Sahadan.Core.Repositories;

namespace Sahadan.Repository.Repositories
{
    public class LeagueRepository : GenericRepository<League>, ILeagueRepository
    {
        public LeagueRepository(SahadanDbContext context) : base(context) { }

        public async Task<League?> GetAllLeagueByIdRepoAsync(int id)
        {
            return await _context.Leagues
                .Include(l => l.Teams)
                    .ThenInclude(t => t.Players)
                .FirstOrDefaultAsync(l => l.LeagueId == id);
        }

        public async Task<League?> GetAllByIdLeagueWithoutPlayersRepoAsync(int id)
        {
            return await _context.Leagues
                .Include(l => l.Teams)
                .FirstOrDefaultAsync(l => l.LeagueId == id);
        }

        public async Task<League?> GetLeagueByIdWithTeamsAsync(int id)
        {
            return await _context.Leagues
                .Include(l => l.Teams)
                .FirstOrDefaultAsync(l => l.LeagueId == id);
        }

        public async Task<IEnumerable<League>> GetAllLeagueRepoAsync()
        {
            return await _context.Leagues
                .Include(l => l.Teams)
                .ThenInclude(t => t.Players)
                .ToListAsync();
        }

        public async Task<IEnumerable<League>> GetAllLeagueWithoutPlayersRepoAsync()
        {
            return await _context.Leagues
                .Include(l => l.Teams)
                .ToListAsync();
        }

        public async Task<bool> ExistsAsync(int id)
        {
            return await _context.Leagues.AnyAsync(l => l.LeagueId == id);
        }



    }
}

using Microsoft.EntityFrameworkCore;
using Sahadan.Core.Models;

namespace Sahadan.Repository
{
    public class SahadanDbContext : DbContext
    {
        public SahadanDbContext(DbContextOptions<SahadanDbContext> options)
            : base(options) { }

        public DbSet<Player> Players { get; set; }
        public DbSet<Team> Teams { get; set; }
        public DbSet<League> Leagues { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfigurationsFromAssembly(typeof(SahadanDbContext).Assembly);
        }
    }
}

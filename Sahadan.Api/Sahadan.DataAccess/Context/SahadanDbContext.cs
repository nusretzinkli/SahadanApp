using Microsoft.EntityFrameworkCore;
using Sahadan.Core.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection.Emit;
using System.Text;
using System.Threading.Tasks;

namespace Sahadan.DataAccess.Context
{
    public class SahadanDbContext : DbContext
    {
        public SahadanDbContext(DbContextOptions<SahadanDbContext> options)

            : base(options) { }

        public DbSet<League> Leagues => Set<League>();
        public DbSet<Team> Teams => Set<Team>();
        public DbSet<Player> Players => Set<Player>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Player>()
                .HasIndex(p => new { p.Name })
                .IsUnique();

            modelBuilder.Entity<Team>()
                .HasIndex(t => new { t.Name })
                .IsUnique();
        }
    }
}

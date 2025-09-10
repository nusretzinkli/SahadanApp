using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Sahadan.Core.Models;

namespace Sahadan.Repository.Configurations
{
    public class LeagueConfiguration : IEntityTypeConfiguration<League>
    {
        public void Configure(EntityTypeBuilder<League> builder)
        {
            builder.HasKey(l => l.LeagueId);

            builder.Property(l => l.LeagueName)
                   .IsRequired()
                   .HasMaxLength(100);

            builder.Property(l => l.Value)
                   .HasColumnType("decimal(18,2)");

            builder.HasMany(l => l.Teams)
                   .WithOne(t => t.League)
                   .HasForeignKey(t => t.LeagueId)
                   .OnDelete(DeleteBehavior.Cascade); // Lig silinirse takımlar da silinir
        }
    }
}

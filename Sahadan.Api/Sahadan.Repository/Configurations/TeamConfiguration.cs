using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Sahadan.Core.Models;

namespace Sahadan.Repository.Configurations
{
    public class TeamConfiguration : IEntityTypeConfiguration<Team>
    {
        public void Configure(EntityTypeBuilder<Team> builder)
        {
            builder.HasKey(t => t.TeamId);

            builder.Property(t => t.TeamName)
                   .IsRequired()
                   .HasMaxLength(100);

            builder.HasMany(t => t.Players)
                   .WithOne(p => p.Team)
                   .HasForeignKey(p => p.TeamId)
                   .OnDelete(DeleteBehavior.SetNull); // Takımsız olabilir
        }
    }
}

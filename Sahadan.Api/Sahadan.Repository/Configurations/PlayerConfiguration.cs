using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Sahadan.Core.Enums;
using Sahadan.Core.Models;

namespace Sahadan.Repository.Configurations
{
    public class PlayerConfiguration : IEntityTypeConfiguration<Player>
    {
        public void Configure(EntityTypeBuilder<Player> builder)
        {
            builder.HasKey(p => p.Id);

            builder.Property(p => p.Name)
                   .IsRequired()
                   .HasMaxLength(100);

            builder.Property(p => p.Salary)
                   .HasColumnType("decimal(18,2)");

            builder.Property(p => p.Positions)
                   .HasConversion(
                        v => string.Join(",", v),
                        v => v.Split(",", StringSplitOptions.RemoveEmptyEntries)
                              .Select(p => Enum.Parse<Position>(p)).ToList()
                   );
        }
    }
}

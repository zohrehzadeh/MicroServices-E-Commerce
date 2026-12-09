using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using MyShop.Modules.Identity.Models;

namespace MyShop.Modules.Identity.Data
{
    public class ShopIdentityDbContext : IdentityDbContext<ApplicationUser>
    {
        public ShopIdentityDbContext(DbContextOptions<ShopIdentityDbContext> options) : base(options)
        {
        }
        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);
            builder.HasDefaultSchema("identity");
            
            builder.Entity<ApplicationUser>()
                .HasIndex(user => user.NormalizedEmail)
                .HasDatabaseName("EmailIndex")
                .IsUnique()
                .HasFilter("[NormalizedEmail] IS NOT NULL");
        }
    }
}
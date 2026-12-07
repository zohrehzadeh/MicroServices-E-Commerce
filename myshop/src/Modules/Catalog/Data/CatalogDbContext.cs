using Microsoft.EntityFrameworkCore;
using MyShop.Modules.Catalog.Models;

namespace MyShop.Modules.Catalog.Data
{
    public sealed class CatalogDbContext(DbContextOptions<CatalogDbContext> options)
        : DbContext(options)
    {
        public DbSet<Product> Products => Set<Product>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.HasDefaultSchema("catalog");

            var product = modelBuilder.Entity<Product>();
            product.Property(x => x.Name).HasMaxLength(200).IsRequired();
            product.Property(x => x.Description).HasMaxLength(2000).IsRequired();
            product.Property(x => x.ImageUrl).HasMaxLength(1000).IsRequired();
            product.Property(x => x.Price).HasPrecision(18, 2);
            product.ToTable("Products", t =>
                t.HasCheckConstraint("CK_Products_Price", "[Price] >= 0"));
        }
    }
}

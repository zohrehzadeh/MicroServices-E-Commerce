using Microsoft.EntityFrameworkCore;
using MyShop.Api.Models;

namespace MyShop.Api.Data
{
    public class ShopDbContext(DbContextOptions<ShopDbContext> options) : DbContext(options)
    {
        public DbSet<Product> Products => Set<Product>();
        protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        var product = modelBuilder.Entity<Product>();
        product.Property(x => x.Name).HasMaxLength(200).IsRequired();
        product.Property(x => x.Description).HasMaxLength(2000).IsRequired();
        product.Property(x => x.ImageUrl).HasMaxLength(1000).IsRequired();
        product.Property(x => x.Price).HasPrecision(18, 2);
        product.ToTable("Products", table =>
            table.HasCheckConstraint("CK_Products_Price", "[Price] >= 0"));
    }
    }
}
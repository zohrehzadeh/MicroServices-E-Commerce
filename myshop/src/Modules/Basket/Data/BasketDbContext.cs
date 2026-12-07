using Microsoft.EntityFrameworkCore;
using MyShop.Modules.Basket.Models;

namespace MyShop.Modules.Basket.Data
{
    public sealed class BasketDbContext(DbContextOptions<BasketDbContext> options)
        : DbContext(options)
    {
        public DbSet<ShoppingCart> ShoppingCarts => Set<ShoppingCart>();
        public DbSet<ShoppingCartItem> BasketItems => Set<ShoppingCartItem>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.HasDefaultSchema("basket");

            var cart = modelBuilder.Entity<ShoppingCart>();
            cart.Property(x => x.UserName).HasMaxLength(200).IsRequired();
            cart.Ignore(x => x.TotalPrice); // computed — don't persist
            cart.ToTable("ShoppingCarts");

            var item = modelBuilder.Entity<ShoppingCartItem>();
            item.ToTable("CartItems");
            item.Property(x => x.Color).HasMaxLength(100);
            item.Property(x => x.ProductName).HasMaxLength(200).IsRequired();
            item.Property(x => x.Price).HasPrecision(18, 2);
            item.HasOne<ShoppingCart>()
                .WithMany(c => c.Items)
                .HasForeignKey(x => x.ShoppingCartId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
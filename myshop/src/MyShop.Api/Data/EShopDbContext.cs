using Microsoft.EntityFrameworkCore;
using MyShop.Api.Models;

namespace MyShop.Api.Data
{
    public class EShopDbContext(DbContextOptions<EShopDbContext> options) : DbContext(options)
    {
        public DbSet<Product> Products => Set<Product>();
        public DbSet<Order> Orders => Set<Order>();
        public DbSet<OrderItem> OrderItems => Set<OrderItem>();
        public DbSet<ShoppingCartItem> CartItems => Set<ShoppingCartItem>();
        public DbSet<ShoppingCart> ShoppingCarts => Set<ShoppingCart>();
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            var product = modelBuilder.Entity<Product>();
            product.Property(x => x.Name).HasMaxLength(200).IsRequired();
            product.Property(x => x.Description).HasMaxLength(2000).IsRequired();
            product.Property(x => x.ImageUrl).HasMaxLength(1000).IsRequired();
            product.Property(x => x.Price).HasPrecision(18, 2);
            product.ToTable("Products", t =>
                t.HasCheckConstraint("CK_Products_Price", "[Price] >= 0"));
 
            var order = modelBuilder.Entity<Order>();
            order.Property(x => x.FirstName).HasMaxLength(200).IsRequired();
            order.Property(x => x.LastName).HasMaxLength(200).IsRequired();
            order.Property(x => x.EmailAddress).HasMaxLength(200).IsRequired();
            order.Property(x => x.AddressLine).HasMaxLength(500).IsRequired();
            order.Property(x => x.TotalPrice).HasPrecision(18, 2);
            order.ToTable("Orders", t =>
                t.HasCheckConstraint("CK_Orders_TotalPrice", "[TotalPrice] >= 0"));
            order.HasMany(o => o.Items)
                .WithOne()
                .HasForeignKey(i => i.OrderId)
                .OnDelete(DeleteBehavior.Cascade);

            var orderItem = modelBuilder.Entity<OrderItem>();
            orderItem.Property(x => x.ProductName).HasMaxLength(200).IsRequired();
            orderItem.Property(x => x.Price).HasPrecision(18, 2);
 
            var cart = modelBuilder.Entity<ShoppingCart>();
            cart.Property(x => x.UserName).HasMaxLength(200).IsRequired();
            cart.Ignore(x => x.TotalPrice); // computed — don't persist
 
            var item = modelBuilder.Entity<ShoppingCartItem>();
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
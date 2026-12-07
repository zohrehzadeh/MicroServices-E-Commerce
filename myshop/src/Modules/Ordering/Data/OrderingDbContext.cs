using Microsoft.EntityFrameworkCore;
using MyShop.Modules.Ordering.Models;

namespace MyShop.Modules.Ordering.Data
{
    public sealed class OrderingDbContext(DbContextOptions<OrderingDbContext> options)
        : DbContext(options)
    {
        public DbSet<Order> Orders => Set<Order>();
        public DbSet<OrderItem> OrderItems => Set<OrderItem>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.HasDefaultSchema("ordering");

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
        }
    }
}
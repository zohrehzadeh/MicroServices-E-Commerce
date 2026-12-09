using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace MyShop.Modules.Identity.Data
{
    public sealed class ShopIdentityDbContextFactory
        : IDesignTimeDbContextFactory<ShopIdentityDbContext>
    {
        public ShopIdentityDbContext CreateDbContext(string[] args)
        {
            var options = new DbContextOptionsBuilder<ShopIdentityDbContext>();

            options.UseSqlServer(sql =>
                sql.MigrationsHistoryTable(
                    "__EFMigrationsHistory",
                    "identity"));

            return new ShopIdentityDbContext(options.Options);
        }
    }
}
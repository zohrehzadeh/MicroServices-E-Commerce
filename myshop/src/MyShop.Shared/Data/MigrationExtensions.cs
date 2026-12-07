using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace MyShop.Shared.Data;

public interface IDataSeeder
{
    Task SeedAllAsync();
}

public static class MigrationExtensions
{
    public static async Task<IApplicationBuilder> UseMigrationAsync<TContext>(
        this IApplicationBuilder app) where TContext : DbContext
    {
        await using var scope = app.ApplicationServices.CreateAsyncScope();
        var context = scope.ServiceProvider.GetRequiredService<TContext>();
        await context.Database.MigrateAsync();

        foreach (var seeder in scope.ServiceProvider.GetServices<IDataSeeder>())
            await seeder.SeedAllAsync();

        return app;
    }
}

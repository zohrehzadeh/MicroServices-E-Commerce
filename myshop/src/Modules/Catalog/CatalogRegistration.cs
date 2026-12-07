using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using MyShop.Modules.Catalog.Data;
using MyShop.Modules.Catalog.Services;
using MyShop.Shared.Data;

namespace MyShop.Modules.Catalog;

public static class CatalogRegistration
{
    public static WebApplicationBuilder AddCatalogRegistration(this WebApplicationBuilder builder)
    {
        builder.Services.AddDbContext<CatalogDbContext>(options =>
            options.UseSqlServer(builder.Configuration.GetConnectionString("shopdb")
                ?? throw new InvalidOperationException("ConnectionStrings:shopdb is missing.")));

        builder.Services.AddScoped<ICatalogService, CatalogService>();
        // builder.Services.AddScoped<IDataSeeder, CatalogDataSeeder>();
        return builder;
    }

    public static async Task UseCatalogRegistrationAsync(this WebApplication app)
    {
        if (app.Environment.IsDevelopment())
            await app.UseMigrationAsync<CatalogDbContext>();
    }
}

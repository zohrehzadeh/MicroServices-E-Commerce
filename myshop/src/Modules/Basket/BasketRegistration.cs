using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using MyShop.Modules.Basket.Data;
using MyShop.Modules.Basket.Services;
using MyShop.Shared.Data;

namespace MyShop.Modules.Basket;

public static class BasketRegistration
{
    public static WebApplicationBuilder AddBasketRegistration(this WebApplicationBuilder builder)
    {
        builder.Services.AddDbContext<BasketDbContext>(options =>
            options.UseSqlServer(builder.Configuration.GetConnectionString("shopdb")
                ?? throw new InvalidOperationException("ConnectionStrings:shopdb is missing.")));

        builder.Services.AddScoped<IBasketService, BasketService>();
        // builder.Services.AddScoped<IDataSeeder, BasketDataSeeder>();
        return builder;
    }

    public static async Task UseBasketRegistrationAsync(this WebApplication app)
    {
        if (app.Environment.IsDevelopment())
            await app.UseMigrationAsync<BasketDbContext>();
    }
}
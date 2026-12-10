using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using MyShop.Modules.Ordering.Data;
using MyShop.Modules.Ordering.Services;
using MyShop.Shared.Data;

namespace MyShop.Modules.Ordering;

public static class OrderingRegistration
{
    public static WebApplicationBuilder AddOrderingRegistration(this WebApplicationBuilder builder)
    {
        builder.Services.AddDbContext<OrderingDbContext>(options =>
            options.UseSqlServer(builder.Configuration.GetConnectionString("shopdb")
                ?? throw new InvalidOperationException("ConnectionStrings:shopdb is missing.")));

        builder.Services.AddScoped<IOrderService, OrderService>();
        builder.Services.AddScoped<IPaymentService, StripePaymentService>();
        // builder.Services.AddScoped<IDataSeeder, OrderingDataSeeder>();
        return builder;
    }

    public static async Task UseOrderingRegistrationAsync(this WebApplication app)
    {
        if (app.Environment.IsDevelopment())
            await app.UseMigrationAsync<OrderingDbContext>();
    }
}
using Microsoft.EntityFrameworkCore;
using MyShop.Api.Data;
using MyShop.Api.Features.Catalog;
using MyShop.Api.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddDbContext<ShopDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("shopdb")
        ?? throw new InvalidOperationException("ConnectionStrings:shopdb is missing.")));
builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddScoped<ICatalogService, CatalogService>();
var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();

    await using var scope = app.Services.CreateAsyncScope();
    var db = scope.ServiceProvider.GetRequiredService<ShopDbContext>();
    await db.Database.MigrateAsync();

    if (!await db.Products.AnyAsync())
    {
        db.Products.AddRange(
            new Product { Name = "Hiking Poles", Description = "For hiking trips", Price = 24.99m },
            new Product { Name = "Outdoor Backpack", Description = "For outdoor essentials", Price = 39.99m });
        await db.SaveChangesAsync();
    }
}

app.UseCors(policy => policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());

app.UseAuthorization();

app.MapControllers();

app.Run();

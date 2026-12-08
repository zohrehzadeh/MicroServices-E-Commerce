using MyShop.Modules.Catalog;
using MyShop.Modules.Basket;
using MyShop.Modules.Ordering;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
builder.Services.AddProblemDetails(options =>
{
    options.CustomizeProblemDetails = context =>
    {
        context.ProblemDetails.Extensions["traceId"] =
            context.HttpContext.TraceIdentifier;
    };
});
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.AddCatalogRegistration();
builder.AddBasketRegistration();
builder.AddOrderingRegistration();
builder.AddRedisOutputCache("cache");
var app = builder.Build();

app.UseExceptionHandler();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();

    await app.UseCatalogRegistrationAsync();
    await app.UseBasketRegistrationAsync();
    await app.UseOrderingRegistrationAsync();
}

app.UseCors(policy => policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());

app.UseAuthorization();

app.UseOutputCache();

app.MapControllers();

app.Run();

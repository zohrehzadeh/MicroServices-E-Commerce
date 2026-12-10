

using MyShop.Modules.Ordering;
using MyShop.Shared.Email;
using MyShop.Modules.Identity;
using MyShop.Modules.Basket;
using MyShop.Modules.Catalog;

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
builder.AddIdentityRegistration();
builder.Services.AddShopEmail(builder.Configuration);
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
    await app.UseIdentityRegistrationAsync();
}

app.UseCors(policy => policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
app.UseAuthentication();
app.UseAuthorization();

app.UseOutputCache();

app.MapControllers();

app.Run();

using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using MyShop.Modules.Identity.Data;
using MyShop.Modules.Identity.Models;

namespace MyShop.Modules.Identity
{
    public static class IdentityRegistration
    {
        public static WebApplicationBuilder AddIdentityRegistration(
            this WebApplicationBuilder builder)
        {
            var connectionString =
                builder.Configuration.GetConnectionString("shopdb")
                ?? throw new InvalidOperationException(
                    "ConnectionStrings:shopdb is missing.");

            builder.Services.AddDbContext<ShopIdentityDbContext>(options =>
                options.UseSqlServer(
                    connectionString,
                    sql => sql.MigrationsHistoryTable(
                        "__EFMigrationsHistory",
                        "identity")));
            builder.Services
                    .AddIdentityCore<ApplicationUser>(options =>
                    {
                        options.User.RequireUniqueEmail = true;

                        options.Password.RequiredLength = 12;
                        options.Password.RequireDigit = true;
                        options.Password.RequireLowercase = true;
                        options.Password.RequireUppercase = true;
                        options.Password.RequireNonAlphanumeric = false;

                        options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(15);
                        options.Lockout.MaxFailedAccessAttempts = 5;
                        options.Lockout.AllowedForNewUsers = true;

                        options.SignIn.RequireConfirmedEmail = true;
                    })
                    .AddRoles<IdentityRole>()
                    .AddEntityFrameworkStores<ShopIdentityDbContext>()
                    .AddSignInManager()
                    .AddDefaultTokenProviders();

            builder.Services
.AddAuthentication(IdentityConstants.ApplicationScheme)
.AddIdentityCookies();

            builder.Services.ConfigureApplicationCookie(options =>
            {
                options.Cookie.Name = "myshop.auth";
                options.Cookie.HttpOnly = true;
                options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
                options.Cookie.SameSite = SameSiteMode.Lax;
                options.ExpireTimeSpan = TimeSpan.FromDays(7);
                options.SlidingExpiration = true;

                // API behavior: return status codes instead of redirecting to a login page
                options.Events.OnRedirectToLogin = context =>
                {
                    context.Response.StatusCode = StatusCodes.Status401Unauthorized;
                    return Task.CompletedTask;
                };
                options.Events.OnRedirectToAccessDenied = context =>
                {
                    context.Response.StatusCode = StatusCodes.Status403Forbidden;
                    return Task.CompletedTask;
                };
            });

            builder.Services.AddAuthorization();

            return builder;
        }
        public static async Task UseIdentityRegistrationAsync(this WebApplication app)
        {
            if (!app.Environment.IsDevelopment())
                return;

            await using var scope = app.Services.CreateAsyncScope();

            var context = scope.ServiceProvider
                .GetRequiredService<ShopIdentityDbContext>();

            await context.Database.MigrateAsync();
        }
    }
}

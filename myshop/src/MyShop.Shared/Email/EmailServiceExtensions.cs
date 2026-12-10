using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace MyShop.Shared.Email
{
    public static class EmailServiceExtensions
    {
        // Registers the real SMTP sender when Email:SmtpHost is configured,
        // otherwise a logging sender so local dev works without credentials.
        public static IServiceCollection AddShopEmail(
            this IServiceCollection services,
            IConfiguration configuration)
        {
            services.Configure<EmailOptions>(
                configuration.GetSection(EmailOptions.SectionName));

            var smtpHost = configuration[$"{EmailOptions.SectionName}:SmtpHost"];
            if (string.IsNullOrWhiteSpace(smtpHost))
            {
                services.AddSingleton<IEmailSender, LoggingEmailSender>();
            }
            else
            {
                services.AddSingleton<IEmailSender, SmtpEmailSender>();
            }

            return services;
        }
    }
}

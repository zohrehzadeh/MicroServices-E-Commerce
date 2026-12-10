using Microsoft.Extensions.Logging;

namespace MyShop.Shared.Email
{
    // Development fallback: logs the email instead of sending it, so the full
    // flow works before SMTP credentials are configured.
    public sealed class LoggingEmailSender(ILogger<LoggingEmailSender> logger) : IEmailSender
    {
        public Task SendAsync(
            string toEmail,
            string subject,
            string htmlBody,
            CancellationToken cancellationToken = default)
        {
            logger.LogInformation(
                "EmailSender (dev): To={ToEmail} Subject={Subject}\n{Body}",
                toEmail,
                subject,
                htmlBody);
            return Task.CompletedTask;
        }
    }
}

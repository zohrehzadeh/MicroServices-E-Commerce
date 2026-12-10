using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using MyShop.Modules.Ordering.Data;
using Stripe.Checkout;

namespace MyShop.Modules.Ordering.Services
{
    public class StripePaymentService(
        OrderingDbContext db,
        IConfiguration configuration,
        ILogger<StripePaymentService> logger) : IPaymentService
    {
        public async Task<string?> CreateCheckoutSessionUrlAsync(
            Guid orderId,
            CancellationToken cancellationToken)
        {
            var clientBaseUrl = configuration["Client:BaseUrl"] ?? "";
            var successUrl = $"{clientBaseUrl}/orders/{orderId}";
            var cancelUrl = $"{clientBaseUrl}/checkout";

            var order = await db.Orders
                .Include(o => o.Items)
                .FirstOrDefaultAsync(o => o.Id == orderId, cancellationToken);

            if (order is null)
                return null;

            var secretKey = configuration["Stripe:SecretKey"];

            // Dev fallback: without a Stripe key, skip Stripe and send the user
            // straight to the order page so local development still works.
            if (string.IsNullOrWhiteSpace(secretKey))
            {
                logger.LogWarning(
                    "StripePaymentService: Stripe:SecretKey is not configured; returning the local success URL for order {OrderId}.",
                    orderId);
                return successUrl;
            }

            var service = new SessionService(new Stripe.StripeClient(secretKey));
            var session = await service.CreateAsync(
                new SessionCreateOptions
                {
                    Mode = "payment",
                    SuccessUrl = successUrl,
                    CancelUrl = cancelUrl,
                    CustomerEmail = order.EmailAddress,
                    LineItems = [.. order.Items.Select(i => new SessionLineItemOptions
                    {
                        Quantity = i.Quantity,
                        PriceData = new SessionLineItemPriceDataOptions
                        {
                            Currency = "usd",
                            UnitAmountDecimal = i.Price * 100,
                            ProductData = new SessionLineItemPriceDataProductDataOptions
                            {
                                Name = i.ProductName,
                            },
                        },
                    })],
                },
                cancellationToken: cancellationToken);

            logger.LogInformation(
                "StripePaymentService: Created Stripe session {SessionId} for order {OrderId}.",
                session.Id,
                orderId);

            return session.Url;
        }
    }
}

using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MyShop.Modules.Ordering.Dtos;
using MyShop.Modules.Ordering.Services;
using MyShop.Shared.Infrastructure;

namespace MyShop.Modules.Ordering.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentsController(
        ILogger<PaymentsController> logger,
        IPaymentService paymentService) : ApiControllerBase
    {
        [HttpPost("checkout-session")]
        public async Task<ActionResult<CheckoutSessionResponse>> CreateCheckoutSession(
            CreateCheckoutSessionRequest request,
            CancellationToken cancellationToken)
        {
            try
            {
                var url = await paymentService.CreateCheckoutSessionUrlAsync(
                    request.OrderId,
                    cancellationToken);

                return url is null
                    ? NotFound($"Order {request.OrderId} was not found.")
                    : Ok(new CheckoutSessionResponse(url));
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while creating the payment session.");
            }
        }
    }
}

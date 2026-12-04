using Microsoft.AspNetCore.Mvc;
using MyShop.Api.Dtos;
using MyShop.Api.Features.Checkout;
using MyShop.Api.Infrastructure;

namespace MyShop.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CheckoutController(ILogger<CheckoutController> logger, ICheckoutService checkout) : ApiControllerBase
    {
        [HttpPost]
        public async Task<IActionResult> Post(CheckoutRequest request, CancellationToken cancellationToken)
        {
            try
            {
                var result = await checkout.CheckoutAsync(request, cancellationToken);
                return result.Status switch
                {
                    CheckoutResultStatus.Conflict => Conflict(),
                    CheckoutResultStatus.Invalid => ValidationProblem(),
                    _ => CreatedAtAction(nameof(OrderController.GetById), "Order", new { id = result.OrderId }, new { result.OrderId }),
                };
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while checking out.");
            }
        }
    }
}

using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MyShop.Modules.Ordering.Dtos;
using MyShop.Modules.Ordering.Services;
using MyShop.Shared.Infrastructure;

namespace MyShop.Modules.Ordering.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CheckoutController(ILogger<CheckoutController> logger, IOrderService orderService) : ApiControllerBase
    {
        [HttpPost]
        public async Task<IActionResult> Post(CheckoutRequest request, CancellationToken cancellationToken)
        {
            try
            {
                var result = await orderService.CheckoutAsync(request, cancellationToken);
                return result.Status switch
                {
                    CheckoutResultStatus.Conflict => Conflict(),
                    CheckoutResultStatus.Invalid => ValidationProblem(),
                    _ => CreatedAtAction(nameof(OrdersController.GetById), "Orders", new { id = result.OrderId }, new { result.OrderId }),
                };
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while checking out.");
            }
        }
    }
}
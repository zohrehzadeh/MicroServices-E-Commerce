using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MyShop.Modules.Ordering.Dtos;
using MyShop.Modules.Ordering.Services;
using MyShop.Shared.Infrastructure;

namespace MyShop.Modules.Ordering.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController(ILogger<OrdersController> logger, IOrderService orderService) : ApiControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<IReadOnlyList<OrderSummaryResponse>>> Get(CancellationToken cancellationToken)
        {
            try
            {
                return Ok(await orderService.GetMyOrdersAsync(cancellationToken));
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while retrieving orders.");
            }
        }

        [HttpGet("{id:guid}")]
        public async Task<ActionResult<OrderResponse>> GetById(Guid id, CancellationToken cancellationToken)
        {
            try
            {
                var order = await orderService.GetMyOrderAsync(id, cancellationToken);
                return order is null ? NotFound($"Order {id} was not found.") : Ok(order);
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while retrieving the order.");
            }
        }
    }
}
using Microsoft.AspNetCore.Mvc;
using MyShop.Shared.Infrastructure;
using MyShop.Modules.Basket.Dtos;
using Microsoft.Extensions.Logging;
using MyShop.Modules.Basket.Services;

namespace MyShop.Modules.Basket.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CartController(ILogger<CartController> logger, IBasketService basket) : ApiControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<CartResponse>> Get(CancellationToken cancellationToken)
        {
            try
            {
                return Ok(await basket.GetCartAsync(cancellationToken));
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while retrieving the cart.");
            }
        }

        [HttpPost("items")]
        public async Task<IActionResult> AddItem(AddCartItemRequest request, CancellationToken cancellationToken)
        {
            try
            {
                var result = await basket.AddItemAsync(request, cancellationToken);
                return result.Status switch
                {
                    BasketResultStatus.NotFound => NotFound($"Product {request.ProductId} was not found."),
                    BasketResultStatus.Conflict => Conflict(),
                    _ => Ok(result.Cart),
                };
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while adding the item to the cart.");
            }
        }

        [HttpPut("items/{id:guid}")]
        public async Task<IActionResult> UpdateQuantity(Guid id, UpdateCartItemRequest request, CancellationToken cancellationToken)
        {
            try
            {
                var result = await basket.UpdateItemQuantityAsync(id, request.Quantity, request.RowVersion, cancellationToken);
                return result.Status switch
                {
                    BasketResultStatus.NotFound => NotFound($"Cart item {id} was not found."),
                    BasketResultStatus.Conflict => Conflict(),
                    _ => NoContent(),
                };
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while updating the cart item.");
            }
        }

        [HttpDelete("items/{id:guid}")]
        public async Task<IActionResult> RemoveItem(Guid id, CancellationToken cancellationToken)
        {
            try
            {
                return await basket.RemoveItemAsync(id, cancellationToken)
                    ? NoContent()
                    : NotFound($"Cart item {id} was not found.");
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while removing the cart item.");
            }
        }
    }
}

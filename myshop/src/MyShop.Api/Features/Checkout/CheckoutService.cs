using Microsoft.EntityFrameworkCore;
using MyShop.Api.Data;
using MyShop.Api.Dtos;
using MyShop.Api.Models;

namespace MyShop.Api.Features.Checkout
{
    public class CheckoutService(
        EShopDbContext db,
        ILogger<CheckoutService> logger) : ICheckoutService
    {
        private const string UserName = "guest";

        public async Task<CheckoutResult> CheckoutAsync(CheckoutRequest request, CancellationToken cancellationToken)
        {
            try
            {
                var cart = await db.ShoppingCarts
                    .Include(c => c.Items)
                    .FirstOrDefaultAsync(c => c.UserName == UserName, cancellationToken);

                if (cart is null || cart.Items.Count == 0)
                {
                    if (logger.IsEnabled(LogLevel.Information))
                    {
                        logger.LogInformation("CheckoutService: Cart is empty, nothing to check out.");
                    }
                    return CheckoutResult.Invalid();
                }

                var order = new Order
                {
                    Id = Guid.NewGuid(),
                    UserName = cart.UserName,
                    FirstName = request.FirstName,
                    LastName = request.LastName,
                    EmailAddress = request.EmailAddress,
                    AddressLine = request.AddressLine,
                    TotalPrice = cart.TotalPrice,
                    CreatedAt = DateTime.UtcNow,
                    Items = [.. cart.Items.Select(i => new OrderItem
                    {
                        Id = Guid.NewGuid(),
                        ProductId = i.ProductId,
                        ProductName = i.ProductName,
                        Price = i.Price,
                        Quantity = i.Quantity
                    })]
                };

                db.Orders.Add(order);
                db.ShoppingCarts.Remove(cart); // items cascade-delete with the cart
                await db.SaveChangesAsync(cancellationToken);

                if (logger.IsEnabled(LogLevel.Information))
                {
                    logger.LogInformation("CheckoutService: Order {OrderId} was created.", order.Id);
                }
                return CheckoutResult.Success(order.Id);
            }
            catch (DbUpdateConcurrencyException ex)
            {
                if (logger.IsEnabled(LogLevel.Information))
                {
                    logger.LogInformation(ex, "CheckoutService: Concurrency conflict during checkout.");
                }
                return CheckoutResult.Conflict();
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "CheckoutService: Failed to check out the cart.");
                throw;
            }
        }
    }
}

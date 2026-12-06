using Microsoft.EntityFrameworkCore;
using MyShop.Api.Data;
using MyShop.Api.Dtos;

namespace MyShop.Api.Features.Ordering
{
    public class OrderService(
        EShopDbContext db,
        ILogger<OrderService> logger) : IOrderService
    {
        private const string UserName = "guest";

        public async Task<IReadOnlyList<OrderSummaryResponse>> GetMyOrdersAsync(CancellationToken cancellationToken)
        {
            try
            {
                return await db.Orders
                    .Where(o => o.UserName == UserName)
                    .OrderByDescending(o => o.CreatedAt)
                    .Select(o => new OrderSummaryResponse
                    {
                        Id = o.Id,
                        UserName = o.UserName,
                        TotalPrice = o.TotalPrice,
                        CreatedAt = o.CreatedAt,
                        FirstName = o.FirstName,
                        LastName = o.LastName,
                        EmailAddress = o.EmailAddress,
                        AddressLine = o.AddressLine
                    })
                    .ToListAsync(cancellationToken);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "OrderService: Failed to retrieve orders.");
                throw;
            }
        }

        public async Task<OrderResponse?> GetMyOrderAsync(Guid id, CancellationToken cancellationToken)
        {
            try
            {
                var order = await db.Orders
                    .Include(o => o.Items)
                    .FirstOrDefaultAsync(o => o.Id == id, cancellationToken);

                if (order is null || order.UserName != UserName)
                {
                    if (logger.IsEnabled(LogLevel.Information))
                    {
                        logger.LogInformation("OrderService: Order {OrderId} was not found.", id);
                    }
                    return null;
                }

                return new OrderResponse
                {
                    Id = order.Id,
                    UserName = order.UserName,
                    TotalPrice = order.TotalPrice,
                    CreatedAt = order.CreatedAt,
                    FirstName = order.FirstName,
                    LastName = order.LastName,
                    EmailAddress = order.EmailAddress,
                    AddressLine = order.AddressLine,
                    Items = [.. order.Items.Select(x => new ShoppingCartItemResponse
                    {
                        Id = x.Id,
                        ProductId = x.ProductId,
                        ProductName = x.ProductName,
                        Quantity = x.Quantity,
                        Price = x.Price
                    })]
                };
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "OrderService: Failed to retrieve order {OrderId}.", id);
                throw;
            }
        }
    }
}

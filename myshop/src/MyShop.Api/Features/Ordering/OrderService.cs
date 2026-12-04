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
                    .Select(o => new OrderSummaryResponse
                    {
                        Id = o.Id,
                        TotalPrice = o.TotalPrice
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
                var order = await db.Orders.FindAsync([id], cancellationToken);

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
                    TotalPrice = order.TotalPrice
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

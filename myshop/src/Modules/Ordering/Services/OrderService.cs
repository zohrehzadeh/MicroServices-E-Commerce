using Microsoft.EntityFrameworkCore;
using MyShop.Modules.Basket.Services;
using MyShop.Modules.Ordering.Data;
using MyShop.Modules.Ordering.Dtos;
using Microsoft.Extensions.Logging;
using MyShop.Shared.Email;

namespace MyShop.Modules.Ordering.Services
{
    public class OrderService(
        OrderingDbContext db,
        IBasketService basket,
        IEmailSender emailSender,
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
                    Items = [.. order.Items.Select(x => new OrderItemResponse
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

        public async Task<CheckoutResult> CheckoutAsync(CheckoutRequest request, CancellationToken cancellationToken)
        {
            try
            {
                var cart = await basket.GetCartAsync(cancellationToken);

                if (cart.Items.Count == 0)
                {
                    if (logger.IsEnabled(LogLevel.Information))
                    {
                        logger.LogInformation("OrderService: Cart is empty, nothing to check out.");
                    }
                    return CheckoutResult.Invalid();
                }

                var order = new Models.Order
                {
                    Id = Guid.NewGuid(),
                    UserName = cart.UserName,
                    FirstName = request.FirstName,
                    LastName = request.LastName,
                    EmailAddress = request.EmailAddress,
                    AddressLine = request.AddressLine,
                    TotalPrice = cart.Total,
                    CreatedAt = DateTime.UtcNow,
                    Items = [.. cart.Items.Select(i => new Models.OrderItem
                    {
                        Id = Guid.NewGuid(),
                        ProductId = i.ProductId,
                        ProductName = i.ProductName,
                        Price = i.Price,
                        Quantity = i.Quantity
                    })]
                };

                db.Orders.Add(order);
                await db.SaveChangesAsync(cancellationToken);

                if (!await basket.ClearCartAsync(cancellationToken))
                {
                    logger.LogWarning("OrderService: Order {OrderId} created but cart was already cleared.", order.Id);
                }

                if (logger.IsEnabled(LogLevel.Information))
                {
                    logger.LogInformation("OrderService: Order {OrderId} was created.", order.Id);
                }

                try
                {
                    var rows = string.Join("", order.Items.Select(i =>
                        $"<tr><td style=\"padding:4px 8px\">{i.ProductName}</td>" +
                        $"<td style=\"padding:4px 8px;text-align:center\">{i.Quantity}</td>" +
                        $"<td style=\"padding:4px 8px;text-align:right\">{i.Price:C}</td></tr>"));

                    await emailSender.SendAsync(
                        request.EmailAddress,
                        $"My Shop order {order.Id} confirmed",
                        $"""
                        <p>Hi {request.FirstName}, thanks for your order!</p>
                        <table style="border-collapse:collapse">
                          <tr style="border-bottom:1px solid #ddd">
                            <th style="padding:4px 8px;text-align:left">Product</th>
                            <th style="padding:4px 8px">Qty</th>
                            <th style="padding:4px 8px;text-align:right">Price</th>
                          </tr>
                          {rows}
                          <tr style="border-top:1px solid #ddd;font-weight:bold">
                            <td colspan="2" style="padding:4px 8px">Total</td>
                            <td style="padding:4px 8px;text-align:right">{order.TotalPrice:C}</td>
                          </tr>
                        </table>
                        <p>Ship to: {request.AddressLine}</p>
                        """,
                        cancellationToken);
                }
                catch (Exception sendError)
                {
                    logger.LogWarning(sendError,
                        "OrderService: Order {OrderId} created but the summary email could not be sent.", order.Id);
                }

                return CheckoutResult.Success(order.Id);
            }
            catch (DbUpdateConcurrencyException ex)
            {
                if (logger.IsEnabled(LogLevel.Information))
                {
                    logger.LogInformation(ex, "OrderService: Concurrency conflict during checkout.");
                }
                return CheckoutResult.Conflict();
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "OrderService: Failed to check out the cart.");
                throw;
            }
        }
    }
}
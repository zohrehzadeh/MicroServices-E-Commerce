using Microsoft.EntityFrameworkCore;
using MyShop.Api.Data;
using MyShop.Api.Dtos;
using MyShop.Api.Models;

namespace MyShop.Api.Features.Basket
{
    public class BasketService(
        EShopDbContext db,
        ILogger<BasketService> logger) : IBasketService
    {
        private const string UserName = "guest";

        public async Task<CartResponse> GetCartAsync(CancellationToken cancellationToken)
        {
            try
            {
                var cart = await GetOrCreateCartAsync(cancellationToken);
                return ToResponse(cart);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "BasketService: Failed to retrieve the cart.");
                throw;
            }
        }

        public async Task<BasketResult> AddItemAsync(AddCartItemRequest request, CancellationToken cancellationToken)
        {
            try
            {
                var product = await db.Products.FindAsync([request.ProductId], cancellationToken);
                if (product is null)
                {
                    if (logger.IsEnabled(LogLevel.Information))
                    {
                        logger.LogInformation("BasketService: Product {ProductId} was not found.", request.ProductId);
                    }
                    return BasketResult.NotFound();
                }

                var cart = await GetOrCreateCartAsync(cancellationToken);
                var existing = cart.Items.FirstOrDefault(x => x.ProductId == request.ProductId);

                if (existing is not null)
                {
                    existing.Quantity += request.Quantity;
                }
                else
                {
                    var item = new ShoppingCartItem
                    {
                        Id = Guid.NewGuid(),
                        ShoppingCartId = cart.Id,
                        ProductId = product.Id,
                        ProductName = product.Name,
                        Price = product.Price,
                        Quantity = request.Quantity,
                        Color = request.Color ?? string.Empty
                    };
                    cart.Items.Add(item);
                    db.CartItems.Add(item);
                }

                await db.SaveChangesAsync(cancellationToken);
                return BasketResult.Success(ToResponse(cart));
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "BasketService: Failed to add product {ProductId} to the cart.", request.ProductId);
                throw;
            }
        }

        public async Task<BasketResult> UpdateItemQuantityAsync(Guid itemId, int quantity, byte[]? rowVersion, CancellationToken cancellationToken)
        {
            try
            {
                var item = await db.CartItems.FindAsync([itemId], cancellationToken);
                if (item is null)
                {
                    if (logger.IsEnabled(LogLevel.Information))
                    {
                        logger.LogInformation("BasketService: Cart item {ItemId} was not found.", itemId);
                    }
                    return BasketResult.NotFound();
                }

                item.Quantity = quantity;
                await db.SaveChangesAsync(cancellationToken);
                return BasketResult.Success(new CartResponse { Id = item.ShoppingCartId });
            }
            catch (DbUpdateConcurrencyException ex)
            {
                if (logger.IsEnabled(LogLevel.Information))
                {
                    logger.LogInformation(ex, "BasketService: Concurrency conflict updating cart item {ItemId}.", itemId);
                }
                return BasketResult.Conflict();
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "BasketService: Failed to update cart item {ItemId}.", itemId);
                throw;
            }
        }

        public async Task<bool> RemoveItemAsync(Guid itemId, CancellationToken cancellationToken)
        {
            try
            {
                var item = await db.CartItems.FindAsync([itemId], cancellationToken);
                if (item is null)
                {
                    if (logger.IsEnabled(LogLevel.Information))
                    {
                        logger.LogInformation("BasketService: Cart item {ItemId} was not found.", itemId);
                    }
                    return false;
                }

                db.CartItems.Remove(item);
                await db.SaveChangesAsync(cancellationToken);
                return true;
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "BasketService: Failed to remove cart item {ItemId}.", itemId);
                throw;
            }
        }

        private async Task<ShoppingCart> GetOrCreateCartAsync(CancellationToken cancellationToken)
        {
            var cart = await db.ShoppingCarts
                .Include(c => c.Items)
                .FirstOrDefaultAsync(c => c.UserName == UserName, cancellationToken);

            if (cart is null)
            {
                cart = new ShoppingCart { Id = Guid.NewGuid(), UserName = UserName };
                db.ShoppingCarts.Add(cart);
                await db.SaveChangesAsync(cancellationToken);
            }

            return cart;
        }

        private static CartResponse ToResponse(ShoppingCart cart) => new()
        {
            Id = cart.Id,
            UserName = cart.UserName,
            Items = [.. cart.Items.Select(x => new ShoppingCartItemResponse
            {
                Id = x.Id,
                ProductId = x.ProductId,
                ProductName = x.ProductName,
                Quantity = x.Quantity,
                Price = x.Price
            })],
            Total = cart.TotalPrice
        };
    }
}

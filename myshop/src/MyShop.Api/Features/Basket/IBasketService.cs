using MyShop.Api.Dtos;

namespace MyShop.Api.Features.Basket
{
    public interface IBasketService
    {
        Task<CartResponse> GetCartAsync(CancellationToken cancellationToken);
        Task<BasketResult> AddItemAsync(AddCartItemRequest request, CancellationToken cancellationToken);
        Task<BasketResult> UpdateItemQuantityAsync(Guid itemId, int quantity, byte[]? rowVersion, CancellationToken cancellationToken);
        Task<bool> RemoveItemAsync(Guid itemId, CancellationToken cancellationToken);
    }
}

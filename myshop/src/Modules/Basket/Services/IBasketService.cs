using MyShop.Modules.Basket.Dtos;

namespace MyShop.Modules.Basket.Services
{
    public interface IBasketService
    {
        Task<CartResponse> GetCartAsync(CancellationToken cancellationToken);
        Task<BasketResult> AddItemAsync(AddCartItemRequest request, CancellationToken cancellationToken);
        Task<BasketResult> UpdateItemQuantityAsync(Guid itemId, int quantity, byte[]? rowVersion, CancellationToken cancellationToken);
        Task<bool> RemoveItemAsync(Guid itemId, CancellationToken cancellationToken);
        Task<bool> ClearCartAsync(CancellationToken cancellationToken);
    }
}

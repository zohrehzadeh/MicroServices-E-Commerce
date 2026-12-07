using MyShop.Modules.Ordering.Dtos;

namespace MyShop.Modules.Ordering.Services
{
    public interface IOrderService
    {
        Task<IReadOnlyList<OrderSummaryResponse>> GetMyOrdersAsync(CancellationToken cancellationToken);
        Task<OrderResponse?> GetMyOrderAsync(Guid id, CancellationToken cancellationToken);
        Task<CheckoutResult> CheckoutAsync(CheckoutRequest request, CancellationToken cancellationToken);
    }
}
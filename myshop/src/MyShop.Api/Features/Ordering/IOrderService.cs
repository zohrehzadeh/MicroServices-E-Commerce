using MyShop.Api.Dtos;

namespace MyShop.Api.Features.Ordering
{
    public interface IOrderService
    {
        Task<IReadOnlyList<OrderSummaryResponse>> GetMyOrdersAsync(CancellationToken cancellationToken);
        Task<OrderResponse?> GetMyOrderAsync(Guid id, CancellationToken cancellationToken);
    }
}

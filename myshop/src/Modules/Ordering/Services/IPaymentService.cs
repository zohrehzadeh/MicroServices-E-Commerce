namespace MyShop.Modules.Ordering.Services
{
    public interface IPaymentService
    {
        Task<string?> CreateCheckoutSessionUrlAsync(
            Guid orderId,
            CancellationToken cancellationToken);
    }
}

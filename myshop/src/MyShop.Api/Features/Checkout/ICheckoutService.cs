using MyShop.Api.Dtos;

namespace MyShop.Api.Features.Checkout
{
    public interface ICheckoutService
    {
        Task<CheckoutResult> CheckoutAsync(CheckoutRequest request, CancellationToken cancellationToken);
    }
}

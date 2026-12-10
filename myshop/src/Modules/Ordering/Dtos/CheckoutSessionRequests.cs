using System.ComponentModel.DataAnnotations;

namespace MyShop.Modules.Ordering.Dtos
{
    public sealed record CreateCheckoutSessionRequest(
        [param: Required] Guid OrderId);

    public sealed record CheckoutSessionResponse(string Url);
}

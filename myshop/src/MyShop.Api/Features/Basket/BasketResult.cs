using MyShop.Api.Dtos;

namespace MyShop.Api.Features.Basket
{
    public enum BasketResultStatus
    {
        Ok,
        NotFound,
        Conflict
    }

    public sealed record BasketResult(BasketResultStatus Status, CartResponse? Cart = null)
    {
        public static BasketResult Success(CartResponse cart) => new(BasketResultStatus.Ok, cart);
        public static BasketResult NotFound() => new(BasketResultStatus.NotFound);
        public static BasketResult Conflict() => new(BasketResultStatus.Conflict);
    }
}

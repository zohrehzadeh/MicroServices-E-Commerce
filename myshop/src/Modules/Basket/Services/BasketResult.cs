using MyShop.Modules.Basket.Dtos;

namespace MyShop.Modules.Basket.Services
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

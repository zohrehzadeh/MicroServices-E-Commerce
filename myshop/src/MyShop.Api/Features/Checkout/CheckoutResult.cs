namespace MyShop.Api.Features.Checkout
{
    public enum CheckoutResultStatus
    {
        Ok,
        Invalid,
        Conflict
    }

    public sealed record CheckoutResult(CheckoutResultStatus Status, Guid? OrderId = null)
    {
        public static CheckoutResult Success(Guid orderId) => new(CheckoutResultStatus.Ok, orderId);
        public static CheckoutResult Invalid() => new(CheckoutResultStatus.Invalid);
        public static CheckoutResult Conflict() => new(CheckoutResultStatus.Conflict);
    }
}

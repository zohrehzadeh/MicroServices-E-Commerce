namespace MyShop.Api.Dtos
{
    public sealed record CartResponse
    {
        public Guid Id { get; set; }
        public IReadOnlyList<ShoppingCartItemResponse> Items { get; set; } = [];
    }
}
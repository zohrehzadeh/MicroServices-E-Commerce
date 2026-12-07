namespace MyShop.Modules.Basket.Dtos
{
    public sealed record CartResponse
    {
        public Guid Id { get; set; }
        public string UserName { get; set; } = default!;
        public IReadOnlyList<ShoppingCartItemResponse> Items { get; set; } = [];
        public decimal Total { get; set; }
    }
}
namespace MyShop.Api.Dtos
{
    public sealed record OrderResponse
    {
        public Guid Id { get; set; }
        public string UserName { get; set; } = default!;
        public decimal TotalPrice { get; set; }
        public DateTime CreatedAt { get; set; }
        public IReadOnlyList<ShoppingCartItemResponse> Items { get; set; } = [];
    }
}
namespace MyShop.Api.Dtos
{
    public sealed record OrderResponse
    {
        public Guid Id { get; set; }
        public string UserName { get; set; } = default!;
        public decimal TotalPrice { get; set; }
        public DateTime CreatedAt { get; set; }
        public string FirstName { get; set; } = default!;
        public string LastName { get; set; } = default!;
        public string EmailAddress { get; set; } = default!;
        public string AddressLine { get; set; } = default!;
        public IReadOnlyList<ShoppingCartItemResponse> Items { get; set; } = [];
    }
}
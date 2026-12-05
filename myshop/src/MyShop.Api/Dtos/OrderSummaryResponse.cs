namespace MyShop.Api.Dtos
{
    public sealed record OrderSummaryResponse
    {
        public Guid Id { get; set; }
        public decimal TotalPrice { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}

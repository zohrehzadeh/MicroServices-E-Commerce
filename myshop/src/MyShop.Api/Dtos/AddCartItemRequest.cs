using System.ComponentModel.DataAnnotations;

namespace MyShop.Api.Dtos
{
    public sealed record AddCartItemRequest
    {
        public Guid ProductId { get; set; }
        [Range(1, 1000)]
        public int Quantity { get; set; }
        public string? Color { get; set; }
    }
}

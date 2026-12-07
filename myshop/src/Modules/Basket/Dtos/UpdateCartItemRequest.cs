using System.ComponentModel.DataAnnotations;

namespace MyShop.Modules.Basket.Dtos
{
    public sealed record UpdateCartItemRequest
    {
        [Range(1, 1000)]
        public int Quantity { get; set; }
        public byte[]? RowVersion { get; set; }
    }
}

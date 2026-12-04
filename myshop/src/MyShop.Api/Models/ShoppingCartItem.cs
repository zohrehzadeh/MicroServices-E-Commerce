using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace MyShop.Api.Models
{
    public class ShoppingCartItem
    {
     public Guid Id { get; set; }
    public Guid ShoppingCartId { get; set; }
    public int Quantity { get; set; } = default!;
    public string Color { get; set; } = default!;
    public Guid ProductId { get; set; } = default!;

    public decimal Price { get; set; } = default!;
    public string ProductName { get; set; } = default!;
    }
}
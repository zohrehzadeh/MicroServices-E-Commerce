namespace MyShop.Modules.Basket.Models
{
    public class ShoppingCart
    {
        public Guid Id { get; set; }
        public string UserName { get; set; } = default!;
        public List<ShoppingCartItem> Items { get; set; } = [];

        public decimal TotalPrice => Items.Sum(x => x.Price * x.Quantity);
    }
}
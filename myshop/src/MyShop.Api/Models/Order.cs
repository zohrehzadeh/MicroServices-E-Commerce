using System.ComponentModel.DataAnnotations;

namespace MyShop.Api.Models
{
    public class Order
    {
        public Guid Id { get; set; }
        public string UserName { get; set; } = default!;
        public decimal TotalPrice { get; set; }
        public DateTime CreatedAt { get; set; }
        public List<OrderItem> Items { get; set; } = new();

        // Address
        [Required(ErrorMessage = "First Name is required.")]
        public string FirstName { get; set; } = default!;

        [Required(ErrorMessage = "Last Name is required.")]
        public string LastName { get; set; } = default!;

        [Required(ErrorMessage = "EmailAddress is required."), EmailAddress]
        public string EmailAddress { get; set; } = default!;

        [Required(ErrorMessage = "AddressLine is required.")]
        public string AddressLine { get; set; } = default!;
    }
}
using System.ComponentModel.DataAnnotations;

namespace MyShop.Modules.Identity.Dtos
{
    public sealed record ConfirmEmailRequest(
    [param: Required, EmailAddress] string Email,
    [param: Required] string Token);

    public sealed record RegisterRequest(
    [param: Required, EmailAddress] string Email,
    [param: Required, MinLength(12)] string Password);

    public sealed record LoginRequest(
        [param: Required, EmailAddress] string Email,
        [param: Required] string Password,
        bool RememberMe = false);
}
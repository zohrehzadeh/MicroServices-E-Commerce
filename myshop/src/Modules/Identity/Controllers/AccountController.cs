using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using MyShop.Modules.Identity.Dtos;
using MyShop.Modules.Identity.Models;
using MyShop.Shared.Email;
using MyShop.Shared.Infrastructure;

namespace MyShop.Modules.Identity.Controllers
{
    [ApiController]
    [Route("api/account")]
    public sealed class AccountController(
        UserManager<ApplicationUser> userManager,
        SignInManager<ApplicationUser> signInManager,
        IEmailSender emailSender,
        IConfiguration configuration,
        ILogger<AccountController> logger) : ApiControllerBase
    {
        private readonly UserManager<ApplicationUser> _userManager = userManager;
        private readonly SignInManager<ApplicationUser> _signInManager = signInManager;
        private readonly ILogger<AccountController> _logger = logger;

        [HttpPost("register")]
        [AllowAnonymous]
        public async Task<IActionResult> Register(RegisterRequest request)
        {
            try
            {
                var user = new ApplicationUser
                {
                    UserName = request.Email,
                    Email = request.Email
                };

                var result = await _userManager.CreateAsync(user, request.Password);

                if (!result.Succeeded)
                {
                    // Don't reveal whether the email already exists vs. a weak password nuance —
                    // return Identity's error codes so the UI can show them, but no user data.
                    return BadRequest(new
                    {
                        errors = result.Errors.Select(e => new { e.Code, e.Description })
                    });
                }

                var token = await _userManager.GenerateEmailConfirmationTokenAsync(user);
                var clientBaseUrl = configuration["Client:BaseUrl"]
                    ?? $"{Request.Scheme}://{Request.Host}";
                var confirmationUrl =
                    $"{clientBaseUrl}/confirm-email" +
                    $"?email={Uri.EscapeDataString(user.Email!)}" +
                    $"&token={Uri.EscapeDataString(token)}";

                try
                {
                    await emailSender.SendAsync(
                        user.Email!,
                        "Confirm your My Shop account",
                        $"""
                        <p>Thanks for creating a My Shop account.</p>
                        <p><a href="{confirmationUrl}">Confirm your email</a></p>
                        <p>If the link doesn't work, paste this URL into your browser:<br/>{confirmationUrl}</p>
                        """);
                }
                catch (Exception sendError)
                {
                    logger.LogWarning(sendError,
                        "AccountController: Confirmation email could not be sent to {Email}.", user.Email);
                }

                return Ok(new
                {
                    message = "Registration successful. Please check your email to confirm your account.",
                    devConfirmationToken = token
                });
            }
            catch (Exception ex)
            {
                return ErrorResponse(_logger, ex, "An error occurred while registering the account.");
            }
        }

        [HttpPost("confirm")]
        [AllowAnonymous]
        public async Task<IActionResult> ConfirmEmail(ConfirmEmailRequest request)
        {
            try
            {
                var user = await _userManager.FindByEmailAsync(request.Email);
                if (user is null)
                    return BadRequest(new { message = "Invalid confirmation." });

                var result = await _userManager.ConfirmEmailAsync(user, request.Token);
                if (!result.Succeeded)
                    return BadRequest(new { message = "Invalid confirmation." });

                return Ok(new { message = "Email confirmed. You can now sign in." });
            }
            catch (Exception ex)
            {
                return ErrorResponse(_logger, ex, "An error occurred while confirming the email address.");
            }
        }

        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<IActionResult> Login(LoginRequest request)
        {
            try
            {
                var result = await _signInManager.PasswordSignInAsync(
                    request.Email,
                    request.Password,
                    isPersistent: request.RememberMe,
                    lockoutOnFailure: true);

                if (result.Succeeded)
                    return Ok(new { message = "Signed in." });

                if (result.IsLockedOut)
                    return StatusCode(StatusCodes.Status423Locked,
                        new { message = "Account temporarily locked. Try again later." });

                if (result.IsNotAllowed)
                    return Unauthorized(new { message = "Please confirm your email before signing in." });

                // Generic message — don't reveal whether the email exists.
                return Unauthorized(new { message = "Invalid email or password." });
            }
            catch (Exception ex)
            {
                return ErrorResponse(_logger, ex, "An error occurred while signing in.");
            }
        }

        [HttpPost("logout")]
        [Authorize]
        public async Task<IActionResult> Logout()
        {
            try
            {
                await _signInManager.SignOutAsync();
                return Ok(new { message = "Signed out." });
            }
            catch (Exception ex)
            {
                return ErrorResponse(_logger, ex, "An error occurred while signing out.");
            }
        }

        [HttpGet("me")]
        [Authorize]
        public async Task<IActionResult> Me()
        {
            try
            {
                var user = await _userManager.GetUserAsync(User);
                if (user is null)
                    return Unauthorized();

                return Ok(new
                {
                    email = user.Email,
                    emailConfirmed = user.EmailConfirmed
                });
            }
            catch (Exception ex)
            {
                return ErrorResponse(_logger, ex, "An error occurred while loading the account.");
            }
        }


    }
}

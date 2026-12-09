using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MyShop.Modules.Identity.Dtos;
using MyShop.Modules.Identity.Models;
using MyShop.Shared.Infrastructure;

namespace MyShop.Modules.Identity.Controllers
{
    [ApiController]
    [Route("api/account")]
    public sealed class AccountController(
        UserManager<ApplicationUser> userManager,
        SignInManager<ApplicationUser> signInManager,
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
                // TODO (next step): send `token` via email. For local dev we return it
                // temporarily so the flow can be tested without a mail server.
                return Ok(new
                {
                    message = "Registration successful. Please confirm your email before signing in.",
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

using Microsoft.AspNetCore.Mvc;
using MyShop.Shared.Infrastructure;

namespace MyShop.Api.Controllers
{
    public sealed record ServiceLinkResponse(string Label, string Description, string Url);
    public sealed record StorefrontResponse(
        IReadOnlyList<string> Categories,
        IReadOnlyList<ServiceLinkResponse> Services);

    [ApiController]
    [Route("api/[controller]")]
    public sealed class StorefrontController : ApiControllerBase
    {
        private static readonly StorefrontResponse Content = new(
            Categories:
            [
                "Great deals", "iPhone", "Android", "iPad", "MacBook",
                "Windows Laptops", "AirPods", "Gaming consoles", "Smartwatches",
                "Home appliances", "TVs",
            ],
            Services:
            [
                new("Protect your tech", "BackUp protection plans", "/services/protection"),
                new("Repair DIY", "Repair and care guides", "/services/repair"),
                new("Express Replacement", "Replacement shipped first, free", "/services/express-replacement"),
            ]);

        [HttpGet]
        public ActionResult<StorefrontResponse> Get() => Ok(Content);
    }
}

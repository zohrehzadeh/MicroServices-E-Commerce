using Microsoft.AspNetCore.Mvc;
using MyShop.Api.Features.Catalog;

namespace MyShop.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController(ICatalogService catalogService): ControllerBase
    {
        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var products = await catalogService.GetProductsAsync(CancellationToken.None);
            return Ok(products);
        }
    }
}
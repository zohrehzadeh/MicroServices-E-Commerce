using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MyShop.Modules.Catalog.Dtos;
using MyShop.Modules.Catalog.Models;
using MyShop.Modules.Catalog.Services;
using MyShop.Shared.Infrastructure;

namespace MyShop.Modules.Catalog.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController(
        ICatalogService catalogService,
        ILogger<ProductsController> logger) : ApiControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<IReadOnlyList<ProductResponse>>> Get(CancellationToken cancellationToken)
        {
            try
            {
                var products = await catalogService.GetProductsAsync(cancellationToken);
                return Ok(products);
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while retrieving products.");
            }
        }

        [HttpGet("{id:guid}")]
        public async Task<ActionResult<ProductResponse>> Get(Guid id, CancellationToken cancellationToken)
        {
            try
            {
                var product = await catalogService.GetProductAsync(id, cancellationToken);
                return product is null ? NotFound($"Product {id} was not found.") : Ok(product);
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while retrieving the product.");
            }
        }

        [HttpPost]
        public async Task<ActionResult> Post(Product request, CancellationToken cancellationToken)
        {
            try
            {
                await catalogService.AddProductAsync(request, cancellationToken);
                return Ok();
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while adding the product.");
            }
        }

        [HttpPut("{id:guid}")]
        public async Task<ActionResult> Put(Guid id, Product request, CancellationToken cancellationToken)
        {
            try
            {
                return await catalogService.UpdateProductAsync(id, request, cancellationToken)
                    ? Ok()
                    : NotFound($"Product {id} was not found.");
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while updating the product.");
            }
        }

        [HttpDelete("{id:guid}")]
        public async Task<ActionResult> Delete(Guid id, CancellationToken cancellationToken)
        {
            try
            {
                return await catalogService.DeleteProductAsync(id, cancellationToken)
                    ? Ok()
                    : NotFound($"Product {id} was not found.");
            }
            catch (Exception ex)
            {
                return ErrorResponse(logger, ex, "An error occurred while deleting the product.");
            }
        }
    }
}

using MyShop.Api.Data;
using MyShop.Api.Dtos;
using Microsoft.EntityFrameworkCore;
namespace MyShop.Api.Features.Catalog
{
    public class CatalogService(ShopDbContext db) : ICatalogService
    {
         public async Task<IReadOnlyList<ProductResponse>> GetProductsAsync(CancellationToken cancellationToken)
         {
            return await db.Products.Select(p => new ProductResponse(p.Id, p.Name, p.Description, p.Price, p.ImageUrl)).ToListAsync(cancellationToken);
         }
    }
}
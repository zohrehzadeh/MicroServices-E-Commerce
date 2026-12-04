using MyShop.Api.Dtos;
using MyShop.Api.Models;

namespace MyShop.Api.Features.Catalog
{
    public interface ICatalogService
    {
        Task<IReadOnlyList<ProductResponse>> GetProductsAsync(
            CancellationToken cancellationToken);
        Task<ProductResponse?> GetProductAsync(Guid id,
            CancellationToken cancellationToken);
        Task AddProductAsync(Product product,
            CancellationToken cancellationToken);
        Task<bool> UpdateProductAsync(Guid id, Product product,
            CancellationToken cancellationToken);
        Task<bool> DeleteProductAsync(Guid id,
            CancellationToken cancellationToken);
    }
}

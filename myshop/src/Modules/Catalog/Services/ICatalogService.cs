using MyShop.Modules.Catalog.Dtos;
using MyShop.Modules.Catalog.Models;

namespace MyShop.Modules.Catalog.Services
{
    public interface ICatalogService
    {
        Task<IReadOnlyList<ProductResponse>> GetProductsAsync(
            string? search,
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

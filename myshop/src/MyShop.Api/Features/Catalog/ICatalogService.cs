using MyShop.Api.Dtos;

namespace MyShop.Api.Features.Catalog
{
    public interface ICatalogService
    {
        Task<IReadOnlyList<ProductResponse>> GetProductsAsync(
            CancellationToken cancellationToken);
    }
}
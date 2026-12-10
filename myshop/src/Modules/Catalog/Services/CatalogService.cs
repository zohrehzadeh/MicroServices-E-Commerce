using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MyShop.Modules.Catalog.Data;
using MyShop.Modules.Catalog.Dtos;
using MyShop.Modules.Catalog.Models;

namespace MyShop.Modules.Catalog.Services
{
    public class CatalogService(
        CatalogDbContext db,
        ILogger<CatalogService> logger) : ICatalogService
    {
        public async Task<ProductResponse?> GetProductAsync(
            Guid id,
            CancellationToken cancellationToken)
        {
            try
            {
                var product = await db.Products.FindAsync([id], cancellationToken);

                if (product is null)
                {
                    if (logger.IsEnabled(LogLevel.Information))
                    {
                        logger.LogInformation("CatalogService: Product {ProductId} was not found.", id);
                    }
                    return null;
                }

                return ToResponse(product);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "CatalogService: Failed to retrieve product {ProductId} from the database.", id);
                throw;
            }
        }

        public async Task<IReadOnlyList<ProductResponse>> GetProductsAsync(
            string? search,
            CancellationToken cancellationToken)
        {
            try
            {
                var query = db.Products.AsQueryable();

                if (!string.IsNullOrWhiteSpace(search))
                {
                    var term = search.Trim();

                    if (decimal.TryParse(
                            term,
                            System.Globalization.NumberStyles.Number,
                            System.Globalization.CultureInfo.InvariantCulture,
                            out var price)
                        || decimal.TryParse(term, out price))
                    {
                        query = query.Where(p => p.Price == price);
                    }
                    else
                    {
                        var pattern = $"%{term}%";
                        query = query.Where(p =>
                            EF.Functions.Like(p.Name, pattern)
                            || EF.Functions.Like(p.Description, pattern));
                    }
                }

                return await query
                    .Select(p => ToResponse(p))
                    .ToListAsync(cancellationToken);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "CatalogService: Failed to retrieve products from the database.");
                throw;
            }
        }

        public async Task AddProductAsync(Product request, CancellationToken cancellationToken)
        {
            try
            {
                var product = new Product
                {
                    Id = Guid.NewGuid(),
                    Name = request.Name,
                    Description = request.Description,
                    Price = request.Price,
                    ImageUrl = request.ImageUrl
                };

                db.Products.Add(product);
                await db.SaveChangesAsync(cancellationToken);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "CatalogService: Failed to add product to the database.");
                throw;
            }
        }

        public async Task<bool> UpdateProductAsync(Guid id, Product request, CancellationToken cancellationToken)
        {
            try
            {
                var product = await db.Products.FindAsync([id], cancellationToken);
                if (product is null)
                {
                    if (logger.IsEnabled(LogLevel.Information))
                    {
                        logger.LogInformation("CatalogService: Product {ProductId} was not found.", id);
                    }
                    return false;
                }

                product.Name = request.Name;
                product.Description = request.Description;
                product.Price = request.Price;
                product.ImageUrl = request.ImageUrl;

                await db.SaveChangesAsync(cancellationToken);
                return true;
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "CatalogService: Failed to update product {ProductId} in the database.", id);
                throw;
            }
        }

        public async Task<bool> DeleteProductAsync(Guid id, CancellationToken cancellationToken)
        {
            try
            {
                var product = await db.Products.FindAsync([id], cancellationToken);
                if (product is null)
                {
                    if (logger.IsEnabled(LogLevel.Information))
                    {
                        logger.LogInformation("CatalogService: Product {ProductId} was not found.", id);
                    }
                    return false;
                }

                db.Products.Remove(product);
                await db.SaveChangesAsync(cancellationToken);
                return true;
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "CatalogService: Failed to delete product {ProductId} from the database.", id);
                throw;
            }
        }

        private static ProductResponse ToResponse(Product product) =>
            new(product.Id, product.Name, product.Description, product.Price, product.ImageUrl);
    }
}

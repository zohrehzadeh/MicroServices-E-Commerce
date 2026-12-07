namespace MyShop.Modules.Catalog.Dtos
{
    public sealed record ProductResponse(Guid Id, string Name, string Description, decimal Price, string ImageUrl);
}

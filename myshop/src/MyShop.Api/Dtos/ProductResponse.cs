namespace MyShop.Api.Dtos
{
  public sealed record ProductResponse(Guid Id, string Name, string Description, decimal Price, string ImageUrl);
}
var builder = DistributedApplication.CreateBuilder(args);

var sqlPassword = builder.AddParameter("sql-password", secret: true);

var sql = builder.AddSqlServer("sql", password: sqlPassword)
    .WithDataVolume("myshop-sql-data")
    .WithLifetime(ContainerLifetime.Persistent);

var database = sql.AddDatabase("shopdb", "MyShop");

var cache = builder.AddRedis("cache")
    .WithDataVolume("myshop-redis-data")
    .WithLifetime(ContainerLifetime.Persistent)
    .WithRedisInsight();

var api = builder.AddProject<Projects.MyShop_Api>("api")
    .WithReference(database)
    .WaitFor(database)
    .WithReference(cache)
    .WaitFor(cache);

var web = builder.AddViteApp("web", "../client")
    .WithReference(api)
    .WithEnvironment("API_HTTP", api.GetEndpoint("http"))
    .WithHttpsEndpoint(port: 5173)
    .WaitFor(api);

api.WithEnvironment("Client__BaseUrl", web.GetEndpoint("https"));

builder.Build().Run();
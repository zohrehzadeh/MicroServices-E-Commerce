var builder = DistributedApplication.CreateBuilder(args);

var sqlPassword = builder.AddParameter("sql-password", secret: true);

var sql = builder.AddSqlServer("sql", password: sqlPassword)
    .WithDataVolume("myshop-sql-data")
    .WithLifetime(ContainerLifetime.Persistent);

var database = sql.AddDatabase("shopdb", "MyShop");

var api = builder.AddProject<Projects.MyShop_Api>("api")
    .WithReference(database)
    .WaitFor(database);

builder.AddViteApp("web", "../client")
    .WithReference(api)
    .WithEnvironment("API_HTTP", api.GetEndpoint("http"))
    .WaitFor(api);

builder.Build().Run();
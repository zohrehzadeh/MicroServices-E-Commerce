# Seeds the MyShop catalog.Products table.
# Auto-detects the running SQL container: prefers the Aspire-managed
# 'sql-*' container, falls back to the standalone 'sql' container.

$container = docker ps --format "{{.Names}}" | Where-Object { $_ -match '^sql-' } | Select-Object -First 1
if (-not $container) { $container = "sql" }
Write-Host "Using SQL container: $container"

# Wait until SQL Server accepts logins (container may still be starting).
$ready = $false
foreach ($i in 1..30) {
    docker exec $container /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P "mystrongPassword1$" -C -l 2 -Q "SELECT 1" *>$null
    if ($LASTEXITCODE -eq 0) { $ready = $true; break }
    Start-Sleep -Seconds 2
}
if (-not $ready) {
    Write-Error "SQL Server in container '$container' did not become ready."
    exit 1
}

docker.exe exec -i $container /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P "mystrongPassword1$" -C -d MyShop -Q "IF NOT EXISTS (SELECT 1 FROM catalog.Products)
    INSERT INTO catalog.Products (Id, Name, Description, Price, ImageUrl) VALUES
    (NEWID(),'Solar Powered Flashlight','A fantastic product for outdoor enthusiasts',19.99,'product1.png'),
    (NEWID(),'Hiking Poles','Ideal for camping and hiking trips',24.99,'product2.png'),
    (NEWID(),'Outdoor Rain Jacket','This product will keep you warm and dry in all weathers',49.99,'product3.png'),
    (NEWID(),'Survival Kit','A must-have for any outdoor adventurer',99.99,'product4.png'),
    (NEWID(),'Outdoor Backpack','This backpack is perfect for carrying all your outdoor essentials',39.99,'product5.png'),
    (NEWID(),'Camping Cookware','This cookware set is ideal for cooking outdoors',29.99,'product6.png'),
    (NEWID(),'Camping Stove','This stove is perfect for cooking outdoors',49.99,'product7.png'),
    (NEWID(),'Camping Lantern','This lantern is perfect for lighting up your campsite',19.99,'product8.png'),
    (NEWID(),'Camping Tent','This tent is perfect for camping trips',99.99,'product9.png');"

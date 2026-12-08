# Seeds the MyShop catalog.Products table.
# Auto-detects the running SQL container: prefers the Aspire-managed
# 'sql-*' container, falls back to the standalone 'sql' container.

$names = docker.exe ps --format "{{.Names}}"
$container = @($names) | Where-Object { $_ -match '^sql-' } | Select-Object -First 1
if (-not $container) { $container = "sql" }
Write-Host "Using SQL container: $container"

# Wait until SQL Server accepts logins (container may still be starting).
$ready = $false
foreach ($i in 1..30) {
    docker.exe exec $container /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P "mystrongPassword1$" -C -l 2 -Q "SELECT 1" *>$null
    if ($LASTEXITCODE -eq 0) { $ready = $true; break }
    Start-Sleep -Seconds 2
}
if (-not $ready) {
    Write-Error "SQL Server in container '$container' did not become ready."
    exit 1
}

docker.exe exec -i $container /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P "mystrongPassword1$" -C -d MyShop -Q "IF NOT EXISTS (SELECT 1 FROM catalog.Products)
    INSERT INTO catalog.Products (Id, Name, Description, Price, ImageUrl) VALUES
    (NEWID(),'iPhone 13 128GB - Midnight','Fully tested, battery health 85%+, unlocked for all carriers',329.00,'categories/iphone.png'),
    (NEWID(),'iPhone 14 Pro 256GB - Deep Purple','ProMotion display, A16 Bionic, battery health 90%+',649.00,'categories/iphone.png'),
    (NEWID(),'Galaxy S22 128GB - Phantom Black','6.1-inch AMOLED, Snapdragon 8 Gen 1, unlocked',349.00,'categories/android.png'),
    (NEWID(),'Google Pixel 7 128GB - Snow','Google Tensor G2, best-in-class camera, unlocked',299.00,'banners/pixel.png'),
    (NEWID(),'MacBook Air (2020) 13-inch - M1, 16GB, 256GB','Apple M1 chip, 18-hour battery, space grey',649.00,'products/macbook/macbook-air-2020.jpg'),
    (NEWID(),'MacBook Pro 16-inch (2019) - i7, 16GB, 512GB','Retina display, 90% battery health, near-mint body',999.00,'products/macbook/macbook-pro-2019.jpg'),
    (NEWID(),'iPad Air 4 64GB - Sky Blue','10.9-inch Liquid Retina, A14 Bionic, Wi-Fi',399.00,'categories/ipad.png'),
    (NEWID(),'AirPods Pro 2 - White','Active noise cancellation, MagSafe case, new tips',159.00,'categories/airpods.png'),
    (NEWID(),'Apple Watch SE 2 (2022) 44mm - Midnight','GPS + Cellular, battery health 100%, sport band',189.00,'products/smartwatches/apple-watch-se.jpg'),
    (NEWID(),'PlayStation 5 Slim 1TB - White','Disc edition, controller included, excellent condition',399.00,'products/consoles/ps5-slim.jpg'),
    (NEWID(),'Nintendo Switch 32GB - Red/Blue','Dock + Joy-Cons included, screen protector applied',229.00,'products/consoles/nintendo-switch.jpg'),
    (NEWID(),'Dyson Airwrap i.d. Multi-Styler - Amber Silk','All attachments included, gift box, like new',349.00,'products/home/dyson-airwrap.jpg'),
    (NEWID(),'Dyson Purifier Cool Gen1 TP10 - White','HEPA air purifier + fan, remote included',329.00,'products/home/dyson-purifier.jpg'),
    (NEWID(),'Hisense 75-inch U68SG Mini LED 4K QLED TV','75U68SG - Mini LED, 144Hz, Dolby Vision, Google TV',899.99,'products/tv/hisense-75u68sg.jpg'),
    (NEWID(),'Hisense 65-inch U68SG Mini LED 4K QLED TV','65U68SG - Mini LED, 144Hz, Dolby Vision, Google TV',599.99,'products/tv/hisense-65u68sg.jpg'),
    (NEWID(),'Hisense 43-inch QD4SR 1080p FHD QDEL TV','43QD4SR - Quantum Dot, FHD smart TV, DTS audio',169.99,'products/tv/hisense-43qd4sr.jpg'),
    (NEWID(),'Hisense 55-inch U88QG Mini LED Pro 4K QLED TV','55U88QG - Mini LED Pro, HDR10+, Google TV',599.99,'products/tv/hisense-55u88qg.jpg'),
    (NEWID(),'Hisense 100-inch U78QG Mini LED Pro 4K QLED TV','100U78QG - Giant Mini LED Pro panel, Google TV',2599.99,'products/tv/hisense-100u78qg.jpg'),
    (NEWID(),'Hisense 55-inch U78QG Mini LED Pro 4K QLED TV','55U78QG - Mini LED Pro, Dolby Vision IQ, Google TV',449.99,'products/tv/hisense-55u78qg.jpg'),
    (NEWID(),'Hisense 50-inch QD6QV HDR QLED 4K Smart TV','50QD6QV - QLED, HDR, voice remote included',259.99,'products/tv/hisense-50qd6qv.jpg'),
    (NEWID(),'Hisense 32-inch QD4HSR 720p HD LED TV','32QD4HSR - Compact HD TV, HDMI + USB',119.99,'products/tv/hisense-32qd4hsr.jpg'),
    (NEWID(),'LG 55-inch QNED85A Mini LED QNED 4K UHD TV (2025)','55QNED85AUA - QNED color, webOS, AI picture',599.99,'products/tv/lg-55qned85a.jpg'),
    (NEWID(),'LG 55-inch QNED80A QNED 4K UHD TV','55QNED80AUA - QNED 4K, webOS, HDR10',399.99,'products/tv/lg-55qned80a.jpg'),
    (NEWID(),'LG 55-inch QNED 85 Mini LED 4K TV (2024)','55QNED85TUA - Mini LED QNED, a7 processor',529.99,'products/tv/lg-55qned85tua.jpg'),
    (NEWID(),'LG CineBeam HU915QB 4K UHD Ultra Short Throw Projector','Laser DLP, Dolby Atmos, ultra short throw - black',3499.99,'products/tv/lg-cinebeam-hu915qb.jpg'),
    (NEWID(),'LG CineBeam S Mini PU615U 4K UST Projector','Ultra short throw, 4K, Dolby Atmos, compact',1099.99,'products/tv/lg-cinebeam-pu615u.jpg'),
    (NEWID(),'LG ProBeam BU70QGT 4K Laser Projector','Signage-grade laser projector, 7000 lumens',2999.99,'products/tv/lg-probeam-bu70qgt.jpg'),
    (NEWID(),'LG 32-inch Smart Monitor 4K UHD','32SQ730S - 4K UHD smart monitor, webOS, USB-C',319.99,'products/tv/lg-32sq730s.jpg');"

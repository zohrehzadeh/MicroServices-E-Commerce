# Ensures the Aspire SQL Server data volume exists and is owned by the
# 'mssql' user inside the container. Fixes the startup failure:
#   BootstrapSystemDataDirectories() failure (HRESULT 0x80070005)
#   Setup FAILED copying system data file ... Access is denied.
# Run this BEFORE starting the AppHost (wired as a dependsOn of "dev: aspire").

$volume = "myshop-sql-data"
$image  = "mcr.microsoft.com/mssql/server:2022-latest"

# Two SQL Server containers cannot share this volume at once — the running
# instance locks the system DB files and the second fails startup with
# HRESULT 0x80070005 (Access is denied). Stop the standalone container first.
$standalone = docker.exe ps -q --filter "name=^sql$"
if ($standalone) {
    Write-Host "Stopping standalone 'sql' container (shares $volume)..."
    docker.exe stop sql | Out-Null
}

$null = docker.exe volume create $volume

docker.exe run --rm --user root `
    -v "${volume}:/var/opt/mssql" `
    --entrypoint /bin/bash `
    $image `
    -c "mkdir -p /var/opt/mssql/data && chown -R mssql /var/opt/mssql"

if ($LASTEXITCODE -ne 0) {
    Write-Error "Failed to fix ownership on volume '$volume'."
    exit $LASTEXITCODE
}

Write-Host "Volume '$volume' is ready (owned by mssql)."

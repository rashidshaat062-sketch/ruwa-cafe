param(
  [int]$Port = 8080
)

$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$DataDir = Join-Path $RootDir "data"
$DataFile = Join-Path $DataDir "cafe-data.json"

if (-not (Test-Path $DataDir)) {
  New-Item -ItemType Directory -Path $DataDir -Force | Out-Null
}
cod
function Read-CafeData {
  if (-not (Test-Path $DataFile)) {
    return @{
      orders = [System.Collections.ArrayList]::new()
      reservations = [System.Collections.ArrayList]::new()
      users = [System.Collections.ArrayList]::new()
    }
  }
  $raw = [System.IO.File]::ReadAllText($DataFile, [System.Text.Encoding]::UTF8)
  if ([string]::IsNullOrWhiteSpace($raw)) {
    return @{
      orders = [System.Collections.ArrayList]::new()
      reservations = [System.Collections.ArrayList]::new()
      users = [System.Collections.ArrayList]::new()
    }
  }
  $parsed = $raw | ConvertFrom-Json
  $ordersList = [System.Collections.ArrayList]::new()
  if ($parsed.orders) {
    foreach ($o in @($parsed.orders)) { [void]$ordersList.Add($o) }
  }
  $resList = [System.Collections.ArrayList]::new()
  if ($parsed.reservations) {
    foreach ($r in @($parsed.reservations)) { [void]$resList.Add($r) }
  }
  $usersList = [System.Collections.ArrayList]::new()
  if ($parsed.users) {
    foreach ($u in @($parsed.users)) { [void]$usersList.Add($u) }
  }
  $unavailList = [System.Collections.ArrayList]::new()
  if ($parsed.unavailableIds) {
    foreach ($id in @($parsed.unavailableIds)) { [void]$unavailList.Add($id) }
  }
  return @{
    orders = $ordersList
    reservations = $resList
    users = $usersList
    unavailableIds = $unavailList
  }
}

function Save-CafeData($data) {
  $payload = [ordered]@{
    orders = @($data.orders)
    reservations = @($data.reservations)
    users = @($data.users)
    unavailableIds = @($data.unavailableIds)
  }
  $json = ConvertTo-Json -InputObject $payload -Depth 10
  [System.IO.File]::WriteAllText($DataFile, $json, [System.Text.UTF8Encoding]::new($false))
}

function Send-Json($response, [int]$statusCode, $obj) {
  $response.StatusCode = $statusCode
  $response.ContentType = "application/json; charset=utf-8"
  $response.Headers["Cache-Control"] = "no-store"
  $json = ConvertTo-Json -InputObject $obj -Depth 10
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
  $response.ContentLength64 = $bytes.Length
  $response.OutputStream.Write($bytes, 0, $bytes.Length)
  $response.Close()
}

function Read-JsonBody($request) {
  $reader = New-Object System.IO.StreamReader($request.InputStream, [System.Text.Encoding]::UTF8)
  $body = $reader.ReadToEnd()
  $reader.Close()
  if ([string]::IsNullOrWhiteSpace($body)) { return $null }
  return $body | ConvertFrom-Json
}

function Get-MimeType($ext) {
  switch ($ext.ToLowerInvariant()) {
    ".html" { return "text/html; charset=utf-8" }
    ".css"  { return "text/css; charset=utf-8" }
    ".js"   { return "application/javascript; charset=utf-8" }
    ".json" { return "application/json; charset=utf-8" }
    ".svg"  { return "image/svg+xml" }
    ".jpg"  { return "image/jpeg" }
    ".jpeg" { return "image/jpeg" }
    ".png"  { return "image/png" }
    default { return "application/octet-stream" }
  }
}

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  RUWA Cafe Live Server running!" -ForegroundColor Green
Write-Host "  Customer site : http://localhost:$Port/cod.html"
Write-Host "  Admin panel   : http://localhost:$Port/admin.html"
Write-Host "  Press Ctrl+C to stop"
Write-Host "========================================" -ForegroundColor Cyan

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $req = $context.Request
    $res = $context.Response
    $path = $req.Url.AbsolutePath

    try {
      if ($path -eq "/api/state" -and $req.HttpMethod -eq "GET") {
        $data = Read-CafeData
        Send-Json $res 200 ([ordered]@{
          orders = @($data.orders)
          reservations = @($data.reservations)
          users = @($data.users)
          unavailableIds = @($data.unavailableIds)
        })
        continue
      }

      if ($path -eq "/api/availability" -and ($req.HttpMethod -eq "POST" -or $req.HttpMethod -eq "PATCH")) {
        $body = Read-JsonBody $req
        $data = Read-CafeData
        $unavailList = [System.Collections.ArrayList]::new()
        if ($body.unavailableIds) {
          foreach ($id in @($body.unavailableIds)) { [void]$unavailList.Add($id) }
        }
        $data.unavailableIds = $unavailList
        Save-CafeData $data
        Send-Json $res 200 ([ordered]@{ ok = $true; unavailableIds = @($data.unavailableIds) })
        continue
      }

      if ($path -eq "/api/users" -and $req.HttpMethod -eq "POST") {
        $body = Read-JsonBody $req
        $data = Read-CafeData
        $data.users.Insert(0, $body)
        Save-CafeData $data
        Send-Json $res 201 ([ordered]@{ ok = $true; user = $body })
        continue
      }

      if ($path -match "^/api/users/([^/]+)$" -and $req.HttpMethod -eq "PATCH") {
        $userId = [System.Uri]::UnescapeDataString($Matches[1])
        $body = Read-JsonBody $req
        $data = Read-CafeData
        foreach ($u in $data.users) {
          if ($u.id -eq $userId) {
            foreach ($prop in $body.PSObject.Properties) {
              $u | Add-Member -MemberType NoteProperty -Name $prop.Name -Value $prop.Value -Force
            }
          }
        }
        Save-CafeData $data
        Send-Json $res 200 ([ordered]@{ ok = $true })
        continue
      }

      if ($path -eq "/api/orders" -and $req.HttpMethod -eq "POST") {
        $body = Read-JsonBody $req
        $data = Read-CafeData
        $data.orders.Insert(0, $body)
        Save-CafeData $data
        Send-Json $res 201 ([ordered]@{ ok = $true; order = $body })
        continue
      }

      if ($path -eq "/api/orders/completed" -and $req.HttpMethod -eq "DELETE") {
        $data = Read-CafeData
        $kept = [System.Collections.ArrayList]::new()
        foreach ($o in $data.orders) {
          if ($o.status -ne "completed" -and $o.status -ne "cancelled") {
            [void]$kept.Add($o)
          }
        }
        $data.orders = $kept
        Save-CafeData $data
        Send-Json $res 200 ([ordered]@{ ok = $true })
        continue
      }

      if ($path -match "^/api/orders/([^/]+)$" -and $req.HttpMethod -eq "PATCH") {
        $orderId = [System.Uri]::UnescapeDataString($Matches[1])
        $body = Read-JsonBody $req
        $data = Read-CafeData
        foreach ($o in $data.orders) {
          if ($o.id -eq $orderId) {
            $o.status = $body.status
          }
        }
        Save-CafeData $data
        Send-Json $res 200 ([ordered]@{ ok = $true })
        continue
      }

      if ($path -eq "/api/reservations" -and $req.HttpMethod -eq "POST") {
        $body = Read-JsonBody $req
        $data = Read-CafeData
        $data.reservations.Insert(0, $body)
        Save-CafeData $data
        Send-Json $res 201 ([ordered]@{ ok = $true; reservation = $body })
        continue
      }

      if ($path -match "^/api/reservations/([^/]+)$" -and $req.HttpMethod -eq "PATCH") {
        $resId = [System.Uri]::UnescapeDataString($Matches[1])
        $body = Read-JsonBody $req
        $data = Read-CafeData
        foreach ($r in $data.reservations) {
          if ($r.id -eq $resId) {
            $r.status = $body.status
          }
        }
        Save-CafeData $data
        Send-Json $res 200 ([ordered]@{ ok = $true })
        continue
      }

      # Static file serving
      if ($path -eq "/") { $path = "/index.html" }
      $relPath = $path.TrimStart("/").Replace("/", [System.IO.Path]::DirectorySeparatorChar)
      $fullRoot = [System.IO.Path]::GetFullPath($RootDir)
      $fullTarget = [System.IO.Path]::GetFullPath((Join-Path $fullRoot $relPath))

      if (-not $fullTarget.StartsWith($fullRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
        $res.StatusCode = 403
        $res.Close()
        continue
      }

      if (-not (Test-Path $fullTarget -PathType Leaf)) {
        $res.StatusCode = 404
        $res.Close()
        continue
      }

      $ext = [System.IO.Path]::GetExtension($fullTarget)
      $res.StatusCode = 200
      $res.ContentType = Get-MimeType $ext
      $bytes = [System.IO.File]::ReadAllBytes($fullTarget)
      $res.ContentLength64 = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
      $res.Close()
    }
    catch {
      try {
        Send-Json $res 500 ([ordered]@{ ok = $false; error = $_.Exception.Message })
      } catch {}
    }
  }
}
finally {
  $listener.Stop()
  $listener.Close()
}

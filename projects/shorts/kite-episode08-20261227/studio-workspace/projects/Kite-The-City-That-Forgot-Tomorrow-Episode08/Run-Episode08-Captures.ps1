$ErrorActionPreference = "Stop"
$env:STUDIO_TARGET = "Kite-The-City-That-Forgot-Tomorrow-Episode08.rbxl"
$env:PYTHONUNBUFFERED = "1"
$root = $PSScriptRoot
Set-Location $root

foreach ($seg in @("a","b","c","d","e","f")) {
  Write-Host "=== CAPTURING SEGMENT $seg ==="
  python .\StudioMCP-Curated.py ".\capture-$seg.json" | Tee-Object -FilePath ".\capture-$seg.log"
  python .\Harvest.py $seg
  $vid = Join-Path $root "native-$seg.mp4"
  $sz = [math]::Round((Get-Item $vid).Length / 1MB, 2)
  Write-Host "=== HARVESTED native-$seg.mp4 ($sz MB) ==="
}
Write-Host "ALL SEGMENTS a-f CAPTURED!"

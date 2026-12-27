$env:STUDIO_TARGET='Kite-The-Door-for-Two-Episode05.rbxl'
$env:PYTHONUNBUFFERED='1'
foreach($lab in @('a','b','c','d','e')) {
 Write-Host "Native segment $lab" 
 python StudioMCP-Curated.py ("capture-"+$lab+".json") | Tee-Object -FilePath ("capture-"+$lab+".log")
 if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}


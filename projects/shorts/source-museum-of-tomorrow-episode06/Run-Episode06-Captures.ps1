$env:STUDIO_TARGET='Kite-Museum-of-Tomorrow-Episode06.rbxl'
$env:PYTHONUNBUFFERED='1'
foreach($lab in @('a','b','c','d','e','f')) {
 Write-Host "Native segment $lab"
 python StudioMCP-Curated.py ("capture-"+$lab+".json") | Tee-Object -FilePath ("capture-"+$lab+".log")
 if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
 python Harvest.py $lab
 if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}


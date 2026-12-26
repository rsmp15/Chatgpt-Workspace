@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>&1 || (echo Node.js is required. & pause & exit /b 1)
set "ASSET_STUDIO_ROOT=%~dp0"
powershell -NoProfile -Command "$ErrorActionPreference='Stop'; $r=$env:ASSET_STUDIO_ROOT; $ok=$false; try{$m=Invoke-RestMethod 'http://127.0.0.1:8766/asset-manifest.json' -TimeoutSec 2; $ok=($null -ne $m.assets)}catch{}; if(-not $ok){$n=(Get-Command node.exe).Source; Start-Process -FilePath $n -ArgumentList @('server.mjs') -WorkingDirectory $r -WindowStyle Hidden; for($i=0;$i -lt 16;$i++){Start-Sleep -Milliseconds 500;try{$m=Invoke-RestMethod 'http://127.0.0.1:8766/asset-manifest.json' -TimeoutSec 2;if($null -ne $m.assets){$ok=$true;break}}catch{}}};if(-not $ok){throw 'Could not start local asset studio on port 8766.'};Start-Process 'http://127.0.0.1:8766/'"
if errorlevel 1 pause

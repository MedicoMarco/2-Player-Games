@echo off
setlocal
pushd "%~dp0.."
powershell.exe -NoProfile -Command "$node=Get-Command node.exe -ErrorAction SilentlyContinue; if ($node -and (Test-Path -LiteralPath 'robot-forge/server/node_modules/ws/package.json')) { try { $null=Invoke-RestMethod -Uri 'http://127.0.0.1:8787/health' -TimeoutSec 2 } catch { Start-Process -FilePath $node.Source -ArgumentList 'robot-forge/server/server.js' -WorkingDirectory (Get-Location).Path -WindowStyle Hidden } }"
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $url='http://127.0.0.1:8767/robot-forge/index.html'; function IsReady { try { (Invoke-WebRequest -UseBasicParsing -Uri $url -TimeoutSec 2).Content -match '<title>Robot Forge' } catch { $false } }; if (-not (IsReady)) { $python=(Get-Command python.exe).Source; Start-Process -FilePath $python -ArgumentList @('-m','http.server','8767','--bind','127.0.0.1') -WorkingDirectory (Get-Location).Path -WindowStyle Hidden; for ($i=0; $i -lt 12 -and -not (IsReady); $i++) { Start-Sleep -Milliseconds 250 } }; if (-not (IsReady)) { throw 'Robot Forge ist unter Port 8767 nicht erreichbar.' }; Start-Process $url"
if errorlevel 1 pause
popd

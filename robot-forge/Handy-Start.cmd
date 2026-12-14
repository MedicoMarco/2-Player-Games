@echo off
setlocal
pushd "%~dp0"
powershell.exe -NoProfile -Command "$ip = Get-NetConnectionProfile | Where-Object NetworkCategory -EQ Private | ForEach-Object {Get-NetIPConfiguration -InterfaceIndex $_.InterfaceIndex} | Where-Object IPv4DefaultGateway | ForEach-Object {$_.IPv4Address.IPAddress} | Select-Object -First 1; if (!$ip) {throw 'Kein privates Heimnetz gefunden.'}; $url='http://'+$ip+':8768'; try {if ((Invoke-RestMethod ($url+'/health') -TimeoutSec 2).game -eq 'robot-forge') {Write-Host $url; exit}} catch {}; node.exe server/lan.js $ip"
pause
popd

# Runs the Microsoft Store build of Blender in the background and waits until it finishes.
# The Store build can only be started through its launcher, which returns at once.
# Usage: powershell -File run-blender.ps1 <script.py> [extra args after --]
param([Parameter(Mandatory)][string]$Script, [string]$Rest)
$start = Get-Date
$launcher = "$env:LOCALAPPDATA\Microsoft\WindowsApps\blender-launcher.exe"
$args2 = @('--background', '--factory-startup', '--python', "`"$Script`"")
if ($Rest) { $args2 += '--'; $args2 += ($Rest -split ' ') }
Start-Process $launcher -ArgumentList $args2 -Wait | Out-Null
Start-Sleep -Seconds 3
while (Get-Process blender -ErrorAction SilentlyContinue | Where-Object { $_.StartTime -ge $start.AddSeconds(-2) }) { Start-Sleep -Seconds 2 }
"done in $([int]((Get-Date) - $start).TotalSeconds) s"

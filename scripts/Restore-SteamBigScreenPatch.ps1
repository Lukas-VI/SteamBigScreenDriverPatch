param(
    [Parameter(Mandatory = $true)]
    [string]$BackupDir,

    [string]$TargetDir = "C:\Windows\System32\DriverStore\FileRepository\lenovofnandfunctionkeys.inf_amd64_e40ba436be734fd2"
)

$ErrorActionPreference = "Stop"

$serviceName = "LenovoFnAndFunctionKeys"
$processNames = @("FnHotkeyUtility", "FnHotkeyCapsLKNumLK", "LenovoUtilityService", "F9Hub", "wscript", "cscript")

if (-not (Test-Path -LiteralPath $BackupDir)) {
    throw "Backup directory not found: $BackupDir"
}

$resolvedTarget = (Resolve-Path -LiteralPath $TargetDir).Path
$resolvedBackup = (Resolve-Path -LiteralPath $BackupDir).Path
$service = Get-Service -Name $serviceName -ErrorAction SilentlyContinue
$restartService = $service -and $service.Status -eq "Running"

if ($restartService) {
    Stop-Service -Name $serviceName -Force
    $service.WaitForStatus("Stopped", "00:00:15")
}

Get-Process -Name $processNames -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 1

Copy-Item -LiteralPath (Join-Path $resolvedBackup "*") -Destination $resolvedTarget -Recurse -Force

if ($restartService) {
    Start-Service -Name $serviceName
}

Write-Host "Restore complete." -ForegroundColor Green
Write-Host "Restored from:"
Write-Host "  $resolvedBackup"

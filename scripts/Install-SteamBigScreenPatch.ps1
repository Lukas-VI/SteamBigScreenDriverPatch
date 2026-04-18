param(
    [string]$TargetDir = "C:\Windows\System32\DriverStore\FileRepository\lenovofnandfunctionkeys.inf_amd64_e40ba436be734fd2"
)

$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
$binDir = Join-Path $repoRoot "bin"
$launcherSource = Join-Path $binDir "F9Hub.exe"
$backupRoot = Join-Path $env:USERPROFILE "Documents\SteamBigScreenDriverPatch-Backups"
$serviceName = "LenovoFnAndFunctionKeys"
$processNames = @("FnHotkeyUtility", "FnHotkeyCapsLKNumLK", "LenovoUtilityService", "F9Hub", "wscript", "cscript")

function Replace-WideStringInBytes {
    param(
        [byte[]]$Bytes,
        [string]$OldValue,
        [string]$NewValue
    )

    $oldBytes = [System.Text.Encoding]::Unicode.GetBytes($OldValue + [char]0)
    $newBytes = [System.Text.Encoding]::Unicode.GetBytes($NewValue + [char]0)

    if ($newBytes.Length -gt $oldBytes.Length) {
        throw "Replacement is longer than source: '$NewValue' > '$OldValue'"
    }

    $count = 0
    for ($i = 0; $i -le $Bytes.Length - $oldBytes.Length; $i++) {
        $matched = $true
        for ($j = 0; $j -lt $oldBytes.Length; $j++) {
            if ($Bytes[$i + $j] -ne $oldBytes[$j]) {
                $matched = $false
                break
            }
        }

        if (-not $matched) {
            continue
        }

        [Array]::Clear($Bytes, $i, $oldBytes.Length)
        [Array]::Copy($newBytes, 0, $Bytes, $i, $newBytes.Length)
        $count++
        $i += $oldBytes.Length - 1
    }

    return $count
}

function Wait-ProcessExitByName {
    param(
        [string[]]$Names,
        [int]$TimeoutSeconds = 15
    )

    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
    while ((Get-Date) -lt $deadline) {
        $alive = Get-Process -Name $Names -ErrorAction SilentlyContinue
        if (-not $alive) {
            return
        }

        Start-Sleep -Milliseconds 500
    }

    $stillAlive = Get-Process -Name $Names -ErrorAction SilentlyContinue
    if ($stillAlive) {
        throw "Processes still alive: $($stillAlive.ProcessName -join ', ')"
    }
}

if (-not (Test-Path -LiteralPath $launcherSource)) {
    throw "Launcher binary not found: $launcherSource"
}

$resolvedTarget = (Resolve-Path -LiteralPath $TargetDir).Path
$exePath = Join-Path $resolvedTarget "FnHotkeyUtility.exe"
$launcherTarget = Join-Path $resolvedTarget "F9Hub.exe"

if (-not (Test-Path -LiteralPath $exePath)) {
    throw "FnHotkeyUtility.exe not found in: $resolvedTarget"
}

New-Item -ItemType Directory -Force -Path $backupRoot | Out-Null
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backupDir = Join-Path $backupRoot ("driver-backup-" + $stamp)

Write-Host "Backing up live driver folder to:" -ForegroundColor Cyan
Write-Host "  $backupDir"
Copy-Item -LiteralPath $resolvedTarget -Destination $backupDir -Recurse -Force

$service = Get-Service -Name $serviceName -ErrorAction SilentlyContinue
$restartService = $service -and $service.Status -eq "Running"

if ($restartService) {
    Write-Host ""
    Write-Host "Stopping Lenovo hotkey service..." -ForegroundColor Cyan
    Stop-Service -Name $serviceName -Force
    $service.WaitForStatus("Stopped", "00:00:15")
}

Write-Host ""
Write-Host "Stopping hotkey processes..." -ForegroundColor Cyan
Get-Process -Name $processNames -ErrorAction SilentlyContinue | Stop-Process -Force
Wait-ProcessExitByName -Names $processNames

Write-Host ""
Write-Host "Copying silent launcher..." -ForegroundColor Cyan
Copy-Item -LiteralPath $launcherSource -Destination $launcherTarget -Force

$bytes = [System.IO.File]::ReadAllBytes($exePath)
$mappings = [ordered]@{
    "\QRCode.html" = "\F9Hub.exe"
    "\QRCodeComercial_cn.html" = "\F9Hub.exe"
    "\QRCodeComercial_en.html" = "\F9Hub.exe"
    "\F9Hub.html" = "\F9Hub.exe"
    "\F9Hub.vbs" = "\F9Hub.exe"
}

$totalPatched = 0
foreach ($entry in $mappings.GetEnumerator()) {
    $totalPatched += Replace-WideStringInBytes -Bytes $bytes -OldValue $entry.Key -NewValue $entry.Value
}

[System.IO.File]::WriteAllBytes($exePath, $bytes)

if ($restartService) {
    Write-Host ""
    Write-Host "Restarting Lenovo hotkey service..." -ForegroundColor Cyan
    Start-Service -Name $serviceName
}

Write-Host ""
Write-Host "Install complete." -ForegroundColor Green
Write-Host "Backup created at:"
Write-Host "  $backupDir"
Write-Host "Reboot recommended before testing Fn+F9."

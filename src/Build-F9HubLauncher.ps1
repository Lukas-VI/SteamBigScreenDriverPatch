$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
$source = Join-Path $PSScriptRoot "F9HubLauncher.cs"
$outputDir = Join-Path $repoRoot "bin"
$output = Join-Path $outputDir "F9Hub.exe"

New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

if (-not (Test-Path -LiteralPath $source)) {
    throw "Source file not found: $source"
}

Add-Type `
    -TypeDefinition (Get-Content -LiteralPath $source -Raw) `
    -Language CSharp `
    -ReferencedAssemblies @(
        "System.dll",
        "System.Drawing.dll",
        "System.Windows.Forms.dll"
    ) `
    -OutputAssembly $output `
    -OutputType WindowsApplication

Write-Host "Built launcher:" -ForegroundColor Green
Write-Host "  $output"

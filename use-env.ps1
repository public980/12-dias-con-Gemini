# Activates project-local Node.js and Google Cloud CLI for the current PowerShell session.
# Usage: . .\use-env.ps1

$ProjectRoot = $PSScriptRoot
$NodeDir = Join-Path $ProjectRoot ".tools\node"
$GcloudBinDir = Join-Path $ProjectRoot ".tools\google-cloud-sdk\bin"
$GcloudConfigDir = Join-Path $ProjectRoot ".gcloud"

$CurrentPaths = $env:PATH -split ";"
$NewPaths = @()
foreach ($Dir in @($NodeDir, $GcloudBinDir)) {
    if ((Test-Path $Dir) -and ($CurrentPaths -notcontains $Dir)) {
        $NewPaths += $Dir
    }
}

if ($NewPaths.Count -gt 0) {
    $env:PATH = ($NewPaths -join ";") + ";" + $env:PATH
}

$env:CLOUDSDK_CONFIG = $GcloudConfigDir

Write-Host "Entorno local activado para este proyecto:" -ForegroundColor Green
Write-Host "  Node.js : $(node -v)"
Write-Host "  npm     : $(npm -v)"
Write-Host "  CLOUDSDK_CONFIG : $env:CLOUDSDK_CONFIG"

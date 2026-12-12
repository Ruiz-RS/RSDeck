<#
.SYNOPSIS
  Builds RSDeck-<version>-win-x64-setup.exe from a published RSDeckAgent.exe (and optional RSDeck.apk) with Inno Setup.
#>
param(
    [Parameter(Mandatory)][string]$Exe,
    [Parameter(Mandatory)][string]$Version,
    [string]$Apk = '',
    [string]$OutDir = 'dist'
)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot

$iscc = (Get-Command ISCC.exe -ErrorAction SilentlyContinue).Source
if (-not $iscc) {
    $iscc = @("${env:ProgramFiles(x86)}\Inno Setup 6\ISCC.exe", "$env:ProgramFiles\Inno Setup 6\ISCC.exe", "$env:LOCALAPPDATA\Programs\Inno Setup 6\ISCC.exe") |
        Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
}
if (-not $iscc) { throw 'Inno Setup 6 was not found: winget install JRSoftware.InnoSetup.' }

$exePath = (Resolve-Path -LiteralPath $Exe).Path
$notices = Join-Path (Split-Path $exePath) 'THIRD-PARTY-NOTICES.txt'
if (-not (Test-Path -LiteralPath $notices)) { throw "THIRD-PARTY-NOTICES.txt is missing next to $exePath" }
$sqlite = Join-Path (Split-Path $exePath) 'e_sqlite3.dll'
if (-not (Test-Path -LiteralPath $sqlite)) { throw "e_sqlite3.dll is missing next to $exePath" }

$loose = Get-ChildItem -LiteralPath (Split-Path $exePath) -Filter *.dll -File -ErrorAction SilentlyContinue |
    Where-Object { $_.Name -ne 'aspnetcorev2_inprocess.dll' -and $_.Name -ne 'e_sqlite3.dll' }
if ($loose) { throw "Unexpected native libraries next to $exePath ($($loose.Name -join ', '))." }

New-Item -ItemType Directory -Force $OutDir | Out-Null
$out = (Resolve-Path -LiteralPath $OutDir).Path

$isccArgs = @(
    "/DAppVersion=$Version",
    "/DSourceExe=$exePath",
    "/DSourceNotices=$notices",
    "/DSourceSqlite=$sqlite",
    "/DOutDir=$out"
)
if ($Apk -and (Test-Path -LiteralPath $Apk)) {
    $apkFull = (Resolve-Path -LiteralPath $Apk).Path
    $isccArgs += "/DSourceApk=$apkFull"
}
$isccArgs += "/Qp"
$isccArgs += (Join-Path $root 'packaging\windows\RSDeck.iss')

& $iscc @isccArgs
if ($LASTEXITCODE) { throw "Inno Setup failed ($LASTEXITCODE)" }

$setup = Join-Path $out "RSDeck-$Version-win-x64-setup.exe"
if (-not (Test-Path -LiteralPath $setup)) { throw "$setup was not written" }
Write-Host $setup

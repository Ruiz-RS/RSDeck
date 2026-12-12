# RSDeck 1.0.0 (by Ruiz) — Engineering Handoff

## 1. Request & Scope
Official desktop + Android control-deck suite **`RSDeck`** (`v1.0.0`, Creator/Publisher: **`Ruiz`**), with zero traces of legacy product names anywhere in filenames, package IDs, HTTP headers, JS globals, certificates, firewall rules, registry entries, or UI strings across all 25 languages.

## 2. Release Artifacts (`dist/RSDeck-1.0.0/`)
- **Windows Official Setup Wizard (bundles `RSDeck.apk` inside for 1-click offline USB deploy):**
  - `C:\Users\Chere\.gemini\antigravity\scratch\RSDeck\dist\RSDeck-1.0.0\RSDeck-1.0.0-win-x64-setup.exe`
- **Android Signed Release APK (`com.ruiz.rsdeck`, signed with RSA-4096 `CN=Ruiz, OU=RSDeck Official, O=Ruiz, C=MX`):**
  - `C:\Users\Chere\.gemini\antigravity\scratch\RSDeck\dist\RSDeck-1.0.0\RSDeck-1.0.0.apk`
- **Windows Portable Edition:**
  - `C:\Users\Chere\.gemini\antigravity\scratch\RSDeck\dist\RSDeck-1.0.0\RSDeckAgent-1.0.0-win-x64.zip`
- **Checksums:**
  - `C:\Users\Chere\.gemini\antigravity\scratch\RSDeck\dist\RSDeck-1.0.0\SHA256SUMS-1.0.0.txt`

## 3. Core Architecture & Entry Points
- **Desktop Hub (`RSDeck.Agent`):** `agent/RSDeck.Agent/RSDeck.Agent.csproj` (`RSDeckAgent.exe`, `%LOCALAPPDATA%\RSDeck\app`, `%APPDATA%\RSDeck\config.json`, mutex `Local\RSDeck.Agent`).
- **Windows Firewall Self-Diagnosis & UAC Auto-Configuration:** `agent/RSDeck.Agent/WindowsFirewall.cs` (`--allow-firewall`, `POST /api/lan/firewall/allow`, rule `"RSDeck Hub (Private Wi-Fi)"`).
- **On-Demand Locale Engine (`5.82 MB / 59 scripts` -> `~211 KB` JSON at boot):** `tools/compile-locales.py`, `android/app/src/main/assets/www/i18n.js` (`window.RSDeckI18n`), `lang-*.json`.
- **Android Client (`com.ruiz.rsdeck`):** `android/app/build.gradle.kts`, `android/app/src/main/java/com/Ruiz-RS/RSDeck/` (`MainActivity.kt`, `AgentLink.kt`, `BridgeActivity.kt`), offline `rsdeck://pair` direct URI pairing, automatic `/24` subnet TLS-pinned DHCP recovery (`autoSearch = true`), low-latency `WifiLock`, OEM background survival helper (Huawei EMUI `PowerGenie` / MIUI / ColorOS / Samsung), and camera tap-to-fullscreen zoom.

## 4. Reproducible Build & Verification Commands
```powershell
# 1. Zero-Trace Verification & xUnit Test Suite (157/157 passed, exit code 0)
dotnet test agent\RSDeck.Agent.Tests\RSDeck.Agent.Tests.csproj -c Release --filter "FullyQualifiedName~WindowsFirewallTests|FullyQualifiedName~PairingTests|FullyQualifiedName~UsbLinkTests|FullyQualifiedName~EndpointTests|FullyQualifiedName~PanelFilesTests"

# 2. Publish Self-Contained Windows x64 Binary (exit code 0)
dotnet publish agent\RSDeck.Agent\RSDeck.Agent.csproj -c Release -f net10.0-windows10.0.19041.0 -r win-x64 --self-contained true -p:PublishSingleFile=true -o dist\publish-win-x64

# 3. Build Signed Android Release APK & Lint (exit code 0)
cd android
.\gradlew.bat lintRelease assembleRelease --no-daemon

# 4. Package Official Windows Installer with Inno Setup 6 (exit code 0)
.\tools\make-windows-installer.ps1 -Exe dist\publish-win-x64\RSDeckAgent.exe -Version 1.0.0 -Apk dist\RSDeck-1.0.0\RSDeck-1.0.0.apk -OutDir dist\RSDeck-1.0.0
```

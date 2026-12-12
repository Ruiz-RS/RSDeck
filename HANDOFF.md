# RSDeck 1.0.0 (por Ruiz) — Documento Técnico de Entrega

## 1. Alcance del Proyecto
Suite oficial de escritorio y Android **`RSDeck`** (`v1.0.0`, Creador / Publisher: **`Ruiz`**), diseñada para convertir cualquier dispositivo Android en un panel táctil de telemetría, sesiones de IA y centro de control (*Control Deck*) conectado por USB o Wi-Fi cifrado.

## 2. Artefactos Oficiales (`dist/RSDeck-1.0.0/` y GitHub Releases)
- **Instalador Oficial para Windows (incluye `RSDeck.apk` integrado para instalación USB sin internet):**
  - `RSDeck-1.0.0-win-x64-setup.exe` (`55,707,727` bytes)
  - SHA-256: `d4311bdc374e80b48ea2887a629b7ce44e63a10612ad981164c877f1ca0a07cf`
- **APK Oficial Firmado para Android (`com.ruiz.rsdeck`, RSA-4096 `CN=Ruiz, OU=RSDeck Official, O=Ruiz, C=MX`):**
  - `RSDeck-1.0.0.apk` (`4,078,311` bytes)
  - SHA-256: `9c2298ac92bb9536711785553da240ab5cb89959484611b3a39e270f741115ff`
- **Edición Portable Windows (x64):**
  - `RSDeckAgent-1.0.0-win-x64.zip` (`74,814,175` bytes)
  - SHA-256: `8f46ead4dfc987ab9335064a79849a2a3c57df22ff20c16e007e8208a6a04b43`

## 3. Arquitectura y Puntos de Entrada Clave
- **Agente de Escritorio (`RSDeck.Agent`):** `agent/RSDeck.Agent/RSDeck.Agent.csproj` (`RSDeckAgent.exe`, `%LOCALAPPDATA%\RSDeck\app`, `%APPDATA%\RSDeck\config.json`, mutex `Local\RSDeck.Agent`).
- **Diagnóstico y Autorreparación del Firewall de Windows:** `agent/RSDeck.Agent/WindowsFirewall.cs` (`--allow-firewall`, `POST /api/lan/firewall/allow`, regla `"RSDeck Hub (Private Wi-Fi)"`).
- **Motor de Localización Bajo Demanda:** `tools/compile-locales.py`, `android/app/src/main/assets/www/i18n.js` (`window.RSDeckI18n`), paquetes `lang-*.json`.
- **Cliente Android (`com.ruiz.rsdeck`):** `android/app/build.gradle.kts`, `android/app/src/main/java/com/ruiz/rsdeck/` (`MainActivity.kt`, `AgentLink.kt`, `BridgeActivity.kt`), emparejamiento directo offline `rsdeck://pair`, autodescubrimiento DHCP en subred `/24` con verificación de huella TLS (`autoSearch = true`), `WifiLock` de baja latencia, asistente OEM de batería (Huawei EMUI / MIUI / ColorOS / Samsung) y zoom a pantalla completa en cámaras.

## 4. Comandos Reproducibles de Compilación y Pruebas
```powershell
# 1. Suite de pruebas unitarias xUnit (.NET 10)
dotnet test agent\RSDeck.Agent.Tests\RSDeck.Agent.Tests.csproj -c Release --filter "FullyQualifiedName~WindowsFirewallTests|FullyQualifiedName~PairingTests|FullyQualifiedName~UsbLinkTests|FullyQualifiedName~EndpointTests|FullyQualifiedName~PanelFilesTests"

# 2. Publicar binario autocontenido Windows x64
dotnet publish agent\RSDeck.Agent\RSDeck.Agent.csproj -c Release -f net10.0-windows10.0.19041.0 -r win-x64 --self-contained true -p:PublishSingleFile=true -o dist\publish-win-x64

# 3. Compilar y validar APK Release firmado
cd android
.\gradlew.bat lintRelease assembleRelease --no-daemon

# 4. Generar instalador oficial de Windows con Inno Setup 6
.\tools\make-windows-installer.ps1 -Exe dist\publish-win-x64\RSDeckAgent.exe -Version 1.0.0 -Apk dist\RSDeck-1.0.0\RSDeck-1.0.0.apk -OutDir dist\RSDeck-1.0.0
```

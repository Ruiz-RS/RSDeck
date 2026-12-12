# Guía de Desarrollo y Compilación — RSDeck

[Volver a RSDeck](../README.md) · [Contribuir](../CONTRIBUTING.md) · [Seguridad](../SECURITY.md)

---

## 1. Estructura del repositorio

| Ruta | Descripción |
|---|---|
| `agent/RSDeck.Agent/` | Agente de escritorio multiplataforma en C# / ASP.NET Core (`.NET 10`) y editor visual `settings.html` |
| `agent/RSDeck.Agent.Tests/` | Suite de pruebas unitarias xUnit |
| `android/` | Aplicación nativa Android en Kotlin (`com.ruiz.rsdeck`, API 21–35) y panel WebView en `app/src/main/assets/www/` |
| `web/` | Landing page oficial futurista construida con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS** |
| `packaging/windows/RSDeck.iss` | Script de Inno Setup 6 para generar el instalador oficial `RSDeck-<version>-win-x64-setup.exe` |
| `tools/` | Herramientas de compilación de paquetes de idioma (`compile-locales.py`), generación de iconos (`generate-rsdeck-brand.py`) y empaquetado (`make-windows-installer.ps1`) |

---

## 2. Requisitos previos

- **.NET 10 SDK** (`winget install Microsoft.DotNet.SDK.10`)
- **OpenJDK 17** y **Android SDK Platform 35**
- **Node.js 20+** y **npm** (para `web/` y pruebas de interfaz)
- **Python 3.11+** (para scripts en `tools/`)
- **Inno Setup 6.3+** (`winget install JRSoftware.InnoSetup`, opcional para generar el instalador `.exe` de Windows)

---

## 3. Compilar y probar localmente

### Agente de Escritorio (`.NET 10`)

```powershell
# Ejecutar pruebas unitarias
dotnet test agent/RSDeck.Agent.Tests/RSDeck.Agent.Tests.csproj -c Release

# Publicar ejecutable único autocontenido para Windows x64
dotnet publish agent/RSDeck.Agent/RSDeck.Agent.csproj -c Release -f net10.0-windows10.0.19041.0 -r win-x64 --self-contained true -p:PublishSingleFile=true -o dist/publish-win-x64
```

### Aplicación Android (`RSDeck.apk`)

```powershell
cd android
.\gradlew.bat lintRelease assembleRelease --no-daemon
```

### Landing Page Oficial (`Next.js + Tailwind CSS`)

```powershell
cd web
npm install
npm run dev     # Servidor de desarrollo en http://localhost:3000
npm run build   # Exportación estática optimizada en web/out/
```

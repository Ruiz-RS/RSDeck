<p align="center"><img src="agent/RSDeck.Agent/rsdeck.ico" width="76" alt="Icono oficial de RSDeck"></p>

<h1 align="center">RSDeck</h1>

<p align="center"><b>Convierte cualquier teléfono o tablet Android en un panel táctil y centro de control para tu PC.</b><br>
Telemetría del sistema en tiempo real, sesiones de IA, control multimedia, audio por aplicación, macros y automatización por USB o Wi-Fi.<br>
Compatible con Windows, Linux y macOS · Sin root, sin cuentas y sin servicios en la nube · <b>Creado por Ruiz</b>.</p>

<p align="center">
  <a href="https://ruiz-rs.github.io/RSDeck/"><b>🌐 Sitio Web Oficial</b></a> ·
  <a href="https://github.com/Ruiz-RS/RSDeck/releases/download/v1.0.0/RSDeck-1.0.0-win-x64-setup.exe"><b>⬇ Descargar para Windows (Instalador .exe)</b></a> ·
  <a href="https://github.com/Ruiz-RS/RSDeck/releases/download/v1.0.0/RSDeck-1.0.0.apk"><b>⬇ Descargar para Android (.apk)</b></a> ·
  <a href="#inicio-rápido"><b>Inicio rápido</b></a>
</p>

<p align="center">
  <a href="https://github.com/Ruiz-RS/RSDeck/actions/workflows/ci.yml"><img src="https://github.com/Ruiz-RS/RSDeck/actions/workflows/ci.yml/badge.svg" alt="Estado de compilación"></a>
  <a href="https://github.com/Ruiz-RS/RSDeck/releases/latest"><img src="https://img.shields.io/github/v/release/Ruiz-RS/RSDeck?label=versi%C3%B3n" alt="Última versión"></a>
  <img src="https://img.shields.io/badge/Windows%20%C2%B7%20Linux%20%C2%B7%20macOS-.NET%2010-512bd4" alt="Windows, Linux, macOS; .NET 10">
  <img src="https://img.shields.io/badge/Android-5.0%2B-3ddc84" alt="Android 5.0+">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencia-MIT-blue" alt="Licencia MIT"></a>
</p>

<p align="center"><img src="docs/hero-0.6.png" width="900" alt="RSDeck mostrando páginas de automatización, inicio y agenda en tres teléfonos"><br>
<sub>Ejemplos de paneles configurables en tiempo real.</sub></p>

**RSDeck** une una **aplicación Android** ligera a pantalla completa (`com.ruiz.rsdeck`) con un **agente de escritorio** de alto rendimiento (`RSDeckAgent`). Diseña tu propio centro de mando desde un editor visual en tu navegador con **162 widgets**, **33 plantillas**, múltiples páginas, pilas inteligentes (*Smart Stack*) y vista previa en vivo. Conecta varios teléfonos con paneles distintos o alterna un mismo teléfono entre varios equipos emparejados.

---

## Qué puedes hacer con RSDeck

| Categoría | Qué aparece y controlas desde el teléfono |
|---|---|
| **Monitorización del PC** | Uso, frecuencia y temperatura de CPU y GPU, memoria RAM y swap, discos, velocidad de red y latencia (ping); gráficos históricos y administrador de procesos |
| **Programación con IA** | Cuotas, tiempos de reinicio y ritmo de consumo de Claude, Codex, Grok, Antigravity y Mistral Vibe; sesiones activas de Claude Code, Codex, OpenCode, Cursor, Cline y Hermes (nativas y en WSL); estado de PRs y CI en GitHub; enrutador LLM local (`llama-swap`) |
| **Control Deck táctil** | Lanzador de aplicaciones y URLs, atajos de teclado y macros; mezclador de volumen individual por aplicación, silenciado de micrófono, control multimedia, escenas de OBS Studio, trackpad inalámbrico y energía del sistema ([ver guía Control Deck](docs/CONTROL-DECK.md)) |
| **Productividad y día a día** | Reproduciendo ahora (Spotify, Plex, Jellyfin o sistema), radio por internet, relojes mundiales, clima, calendarios, correo, menciones de Slack, Discord, notas, listas de tareas, Pomodoro y temporizadores |
| **Domótica y automatización** | Valores y notificaciones por Webhook, clientes MQTT, paneles y voz de Home Assistant, impresoras 3D (Bambu Lab, Klipper, OctoPrint), cámaras IP / pantalla compartida con zoom táctil y reglas reactivas según la actividad de tu PC |

<p align="center"><a href="docs/tour-0.6.mp4"><img src="docs/tour-0.6.gif" width="780" alt="Recorrido en vivo de RSDeck"></a><br>
<sub>Demostración de notificaciones, aprobaciones de agentes de IA desde el celular y cambio automático de página.</sub></p>

---

## Novedades de ingeniería en RSDeck 1.0.0

- **Instalador Todo-en-Uno para Windows:** `RSDeck-1.0.0-win-x64-setup.exe` incluye el entorno `.NET 10` autocontenido, configuración asistida del **Firewall de Windows** y lleva **`RSDeck.apk` integrado** para instalar la app en tu Android por cable USB sin necesidad de internet.
- **Diagnóstico y Autorreparación de Firewall:** Detección automática en tiempo real de bloqueos silenciosos de Windows Defender Firewall (`NotifyOnListen = False`) con autorización en **1 clic** desde el panel web.
- **Emparejamiento Wi-Fi 100% Offline (`rsdeck://pair`) y Autodescubrimiento DHCP:** Vinculación directa mediante código QR o enlace pegable sin depender de servidores externos, con certificado TLS autofirmado fijado (*certificate pinning* SHA-256) y búsqueda automática en la subred local `/24` cuando el módem renueva la IP de tu PC.
- **Arranque Ultrarrápido en WebView:** Motor de idiomas bajo demanda (`lang-*.json`) que reduce más del **93%** la carga de JavaScript al iniciar, ideal para reutilizar teléfonos Android antiguos o de gama media.
- **Optimización para Huawei EMUI, Xiaomi MIUI y Samsung:** Bloqueo Wi-Fi de baja latencia (`WIFI_MODE_FULL_LOW_LATENCY`) y acceso directo a la gestión de inicio automático / batería del fabricante (`PowerGenie` / `AutoStart`).

---

## Inicio rápido

Necesitas un teléfono **Android 5.0 o superior** (Android 6+ recomendado) y un ordenador con **Windows 10/11 (x64)**, Linux o macOS.

### 1. Instala RSDeck en tu PC

1. Descarga y ejecuta [**`RSDeck-1.0.0-win-x64-setup.exe`**](https://github.com/Ruiz-RS/RSDeck/releases/download/v1.0.0/RSDeck-1.0.0-win-x64-setup.exe).
2. Marca la casilla **Autorizar conexión Wi-Fi en el Firewall de Windows (red Privada)** durante el asistente si planeas conectarte sin cable USB.
3. Al finalizar, RSDeck quedará activo en la bandeja del sistema y abrirá su editor en **`http://127.0.0.1:8765`**.

### 2. Instala y conecta tu teléfono Android

| Por cable USB (y respaldo Wi-Fi automático) | Solo por Wi-Fi (sin cable ni depuración USB) |
|---|---|
| 1. En el teléfono activa **Opciones de desarrollador → Depuración USB**, conéctalo al PC y acepta la huella RSA.<br>2. Si aún no instalaste el APK, abre `http://127.0.0.1:8765` → **General → Instalar la app en el teléfono** (usa el `RSDeck.apk` ya incluido en el instalador de Windows).<br>3. Si activas Wi-Fi en RSDeck mientras está conectado por USB, el teléfono guardará automáticamente la llave y cambiará a Wi-Fi en cuanto desconectes el cable. | 1. Descarga e instala [**`RSDeck-1.0.0.apk`**](https://github.com/Ruiz-RS/RSDeck/releases/download/v1.0.0/RSDeck-1.0.0.apk) en tu celular.<br>2. En tu PC abre `http://127.0.0.1:8765`, ve a **General → Wi-Fi y Tailscale**, activa **Permitir que el teléfono se conecte sin cable USB**, pulsa **Guardar** y **Reiniciar para aplicar**.<br>3. Haz clic en **Emparejar un teléfono por Wi-Fi**, escanea el código QR `rsdeck://pair` (o pega el enlace tocando *"PC no conectada"* dentro de la app) y confirma el código de verificación. |

### 3. Diseña tu panel a medida

Abre <http://127.0.0.1:8765> (o haz doble clic en el icono de **RSDeck** en la bandeja de Windows). En **Páginas**, selecciona una plantilla, arrastra y redimensiona widgets sobre la cuadrícula `12 × 6` y pulsa **Guardar**. Desliza con el dedo o usa las teclas de volumen del celular para cambiar de página.

---

## Galería de páginas y plantillas

Comienza con plantillas listas para **Inicio**, **Sistema**, **Cuotas de IA**, **Sesiones**, **Música**, **Agenda**, **Automatización** o **Control Deck**, en orientación horizontal o vertical. Con **Smart Stack** puedes agrupar hasta 12 widgets en un mismo bloque.

| Inicio | Sesiones de IA |
|---|---|
| ![Reloj, clima, multimedia y métricas del PC](docs/screenshots/home.png) | ![Sesiones de programación y actividad de GitHub](docs/screenshots/work.png) |
| **Sistema** | **Editor visual** |
| ![Gráficos de CPU, GPU, memoria y red](docs/screenshots/system.png) | ![Editor de páginas y ajustes de widgets](docs/screenshots/settings-editor.png) |

---

## Soporte por plataforma

| Función | Windows 10/11 | Linux | macOS |
|---|---|---|---|
| Arquitectura | x64 / ARM64 | x64 / ARM64 (glibc) | Apple Silicon / Intel |
| CPU, RAM, discos, red y procesos | ✓ | ✓ | ✓ |
| Telemetría de GPU | Contadores nativos Windows, `nvidia-smi` y LibreHardwareMonitor opcional | NVIDIA / AMD / Intel | Apple Silicon / AMD |
| Sesiones multimedia | Nativo (WinRT Media Session) | `playerctl` | `nowplaying-cli` / Spotify / Música |
| Mezclador de volumen | Nativo (Core Audio / NAudio) | `wpctl` / `pactl` | Salida del sistema |
| Interfaz del agente | Icono en bandeja + editor web | Editor web | Icono en barra de menú + editor web |

---

## Documentación en Español

| Guía | Contenido |
|---|---|
| [Instalación y conexiones](docs/SETUP.md) | Instalador Windows, Firewall, USB, Wi-Fi `rsdeck://pair`, Tailscale, Wi-Fi ADB y solución de problemas |
| [Guía de usuario](docs/GUIDE.md) | Catálogo de plantillas y widgets, sesiones de IA, editor visual, webhooks y reglas automáticas |
| [Apariencia y temas](docs/APPEARANCE.md) | Fuentes, superficies, temas visuales, herencia por página/widget y vista previa en vivo |
| [Control Deck](docs/CONTROL-DECK.md) | Audio por aplicación, micrófono, multimedia, OBS Studio, atajos, macros y trackpad |
| [Integraciones](docs/HOME-ASSISTANT.md) | [Home Assistant](docs/HOME-ASSISTANT.md) · [Discord](docs/DISCORD.md) · [MQTT](docs/MQTT.md) · [Klipper](docs/KLIPPER.md) · [Bambu Lab](docs/BAMBU.md) · [OctoPrint](docs/OCTOPRINT.md) · [Jellyfin](docs/JELLYFIN.md) · [Steam](docs/STEAM.md) · [Slack](docs/SLACK.md) · [Correo](docs/MAIL.md) · [Gitea](docs/GITEA.md) · [Trello](docs/TRELLO.md) |
| [Desarrollo y compilación](docs/DEVELOPMENT.md) | Arquitectura `.NET 10` + Kotlin/WebView, compilación local, empaquetado Inno Setup y pruebas |
| [Seguridad](SECURITY.md) y [Privacidad](PRIVACY.md) | Modelo de seguridad TLS fijado, aislamiento de secretos y tabla de conexiones opcionales |

---

## Créditos y Licencia

- **Creador y mantenedor:** **Ruiz** ([Ruiz-RS](https://github.com/Ruiz-RS))
- Distribuido bajo la [Licencia MIT](LICENSE).

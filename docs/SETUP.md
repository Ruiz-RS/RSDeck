# Instalación y Conexiones — RSDeck

[Volver a RSDeck](../README.md) · [Guía de usuario](GUIDE.md) · [Control Deck](CONTROL-DECK.md) · [Desarrollo](DEVELOPMENT.md)

---

## 1. Instalar RSDeck en el ordenador

### Windows 10 / 11 (x64) — Instalador oficial recomendado

1. Descarga [**`RSDeck-1.0.0-win-x64-setup.exe`**](https://github.com/Ruiz-RS/RSDeck/releases/download/v1.0.0/RSDeck-1.0.0-win-x64-setup.exe).
2. Ejecuta el asistente (se instala por usuario en `%LOCALAPPDATA%\RSDeck\app` y conserva tus ajustes en `%APPDATA%\RSDeck\config.json`).
3. Durante la instalación puedes activar:
   - **Iniciar RSDeck automáticamente con Windows**
   - **Autorizar conexión Wi-Fi en el Firewall de Windows (red Privada)**
4. El instalador incluye **`RSDeck.apk` integrado**, por lo que puedes instalar la aplicación al teléfono por cable USB sin necesidad de conexión a internet.

### Ubicación de archivos

| Plataforma | Binarios del programa | Configuración (se conserva al actualizar) | Registro (`agent.log`) |
|---|---|---|---|
| **Windows** | `%LOCALAPPDATA%\RSDeck\app` | `%APPDATA%\RSDeck\config.json` | `%LOCALAPPDATA%\RSDeck\agent.log` |
| **Linux** | `~/.local/share/RSDeck/app` | `~/.config/RSDeck/config.json` | `~/.local/share/RSDeck/agent.log` |
| **macOS** | `~/Library/Application Support/RSDeck/app` | `~/Library/Application Support/RSDeck/config.json` | `~/Library/Application Support/RSDeck/agent.log` |

---

## 2. Conectar el teléfono por USB

1. En tu teléfono Android (5.0 o superior), abre **Ajustes → Acerca del teléfono** y toca **Número de compilación** 7 veces para activar las **Opciones de desarrollador**.
2. Entra en **Opciones de desarrollador** y activa **Depuración USB** (en equipos Xiaomi / MIUI activa también *Instalar vía USB*).
3. Conecta el teléfono al PC con un cable USB de datos y acepta el aviso **¿Permitir depuración USB?** marcando *Permitir siempre desde este ordenador*.
4. Si aún no tienes instalada la app en el celular, abre `http://127.0.0.1:8765` → **General → Conexión del teléfono → Instalar la app en el teléfono**. RSDeck instalará el `RSDeck.apk` integrado mediante `adb` y abrirá el panel automáticamente.

---

## 3. Conexión por Wi-Fi y Tailscale (`rsdeck://pair`)

El acceso por Wi-Fi está desactivado por defecto para que el agente solo escuche en `127.0.0.1` hasta que tú lo decidas.

### Cómo activarlo

1. Abre `http://127.0.0.1:8765` en tu ordenador (o haz doble clic en el icono de **RSDeck** en la bandeja del sistema).
2. Ve a **General → Wi-Fi y Tailscale** y activa **Permitir que el teléfono se conecte sin el cable USB**.
3. Haz clic en **Guardar** y pulsa **Reiniciar para aplicar** en la barra superior. Verás el estado *"Escuchando en el puerto 8766"*.
4. **Firewall de Windows:** Si tu equipo tiene desactivadas las notificaciones del firewall (`NotifyOnListen = False`), RSDeck mostrará automáticamente un aviso amarillo con el botón **Permitir en Firewall de Windows**. Haz clic en él y acepta el permiso UAC para registrar la regla entrante en tu red **Privada**.

### Dos formas de emparejar el teléfono

- **Emparejamiento automático por USB (recomendado si tienes cable):** Con Wi-Fi ya activo en RSDeck, conecta el teléfono por USB **una sola vez**. El teléfono recibirá las direcciones del PC, el token compartido y la huella SHA-256 del certificado TLS. Al desconectar el cable, cambiará automáticamente a Wi-Fi (`https://<ip-del-pc>:8766`) y volverá a USB cuando lo conectes de nuevo.
- **Emparejamiento 100% sin cable (QR o enlace directo `rsdeck://pair`):**
  1. Instala [**`RSDeck-1.0.0.apk`**](https://github.com/Ruiz-RS/RSDeck/releases/download/v1.0.0/RSDeck-1.0.0.apk) en el teléfono.
  2. En el PC pulsa **Emparejar un teléfono por Wi-Fi**.
  3. Escanea el código QR `rsdeck://pair` (o copia el enlace y pégalo en el teléfono tocando el aviso *"PC no conectada"* dentro de RSDeck) y verifica que el código de 8 caracteres coincida con el que muestra tu PC.

### Recuperación automática ante cambios de IP (DHCP) y Tailscale

- Si tu router doméstico cambia la dirección IP local de tu PC al reiniciar, RSDeck Android cuenta con **búsqueda automática en la subred `/24` activada por defecto**, verificando criptográficamente la huella SHA-256 del certificado TLS de tu equipo antes de enviar cualquier credencial.
- Para conectarte desde otra red o fuera de casa, instala [Tailscale](https://tailscale.com) tanto en el PC como en el teléfono: RSDeck detecta y ofrece automáticamente tu dirección `100.64.x.x`.

---

## 4. Optimización en Huawei EMUI, Xiaomi MIUI y Samsung

Algunos fabricantes cierran conexiones en segundo plano o ponen el chip Wi-Fi en ahorro profundo cuando la pantalla se atenúa:
- **RSDeck** adquiere automáticamente un `WifiLock` de baja latencia mientras el panel está visible.
- Para mantener activo el **Puente RSDeck** (portapapeles y notificaciones en segundo plano), abre la pantalla **Puente RSDeck** en el teléfono y pulsa **Permitir ejecución en segundo plano**, que te llevará directamente al gestor de arranque del fabricante (*Inicio de aplicaciones / PowerGenie* en Huawei, *Inicio automático* en Xiaomi, *Batería* en Samsung/ColorOS).

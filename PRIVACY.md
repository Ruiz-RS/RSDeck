# Política de Privacidad

**RSDeck** funciona de manera **100% local** entre tu ordenador y tu teléfono Android:
- **Cero telemetría y cero analíticas:** RSDeck no recopila estadísticas de uso, métricas de fallos ni identificadores de dispositivo.
- **Sin cuentas ni servidores en la nube:** No existen servidores centrales de RSDeck. Incluso el emparejamiento por código QR (`rsdeck://pair`) opera directamente en tu red local sin pasar por ninguna página web externa.
- **Credenciales solo en tu PC:** Tus llaves de API, tokens de integraciones, contraseñas de correo, direcciones de cámaras y comandos locales se guardan únicamente en `%APPDATA%\RSDeck\config.json` (con permisos restringidos al propietario en Linux/macOS) y jamás se envían al teléfono (`AgentConfig.ToPublic()`).

---

## Conexiones de red locales

| Destino | Propósito | Cómo desactivarlo |
|---|---|---|
| `127.0.0.1:8765` | Editor web local, bandeja del sistema y hooks locales de agentes de IA | Siempre local a tu PC (nunca sale a la red) |
| Túnel USB (`adb reverse`) | Comunicación cifrada TLS entre la app Android y tu PC por cable USB | Desconecta el cable USB o ignora el número de serie en *General → Conexión del teléfono* |
| Puerto Wi-Fi (`0.0.0.0:8766`) | Conexión HTTPS con certificado fijado SHA-256 para teléfonos emparejados en tu red local o Tailscale | Desactivado por defecto; apágalo en *General → Wi-Fi y Tailscale* |

---

## Conexiones salientes opcionales (solo cuando tú activas el widget o función)

RSDeck **solo** realiza peticiones hacia internet o servicios externos cuando añades un widget que lo requiere o activas explícitamente la integración correspondiente:

| Función / Widget | A dónde se conecta | Qué envía | Cómo desactivarlo |
|---|---|---|---|
| **Actualizaciones de RSDeck** | `api.github.com`, `github.com/Ruiz-RS/RSDeck` | Consulta la última versión publicada cada 6 horas | Desactiva *Actualizaciones automáticas* en *General → Actualizaciones* |
| **Clima / Calidad del aire** | `api.open-meteo.com`, `geocoding-api.open-meteo.com` | Latitud y longitud configuradas en el widget de clima | Elimina el widget de Clima o borra las coordenadas |
| **Acciones / Mercados** | Proveedor financiero público configurado | Símbolos bursátiles de tu lista de seguimiento | Elimina el widget de Acciones |
| **Radio por internet y logos** | URL de la emisora elegida / directorio de radios | Conexión de audio en streaming desde tu PC | Detén la emisora o elimina los widgets de Radio |
| **Letras sincronizadas** | `lrclib.net` | Título, artista y duración de la canción en reproducción | Desactiva la búsqueda de letras en las opciones del widget |
| **Cuotas de IA (Claude, Codex, Cline, etc.)** | Endpoints oficiales del proveedor correspondiente | Token local ya autenticado en tu CLI (solo mientras una página activa muestra ese widget) | Desactiva el proveedor en *General → Cuotas de IA* o quita el widget |
| **GitHub (PRs, CI, Estrellas)** | `api.github.com` (mediante `gh` CLI local) | Repositorios configurados en el widget | Quita los widgets de GitHub |
| **Integraciones propias (Home Assistant, MQTT, Klipper, Bambu, OctoPrint, Jellyfin, Plex, Spotify, Discord, Slack, Trello, Gitea, Correo IMAP)** | Servidor o API que tú configures explícitamente | Credenciales configuradas por ti en *Ajustes* | Borra la URL/cuenta en *Ajustes* o elimina el widget |

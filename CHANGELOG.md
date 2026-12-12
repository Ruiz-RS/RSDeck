# Historial de Cambios — RSDeck

## 1.0.0 — 2026-12-11

Lanzamiento oficial de **RSDeck 1.0.0** por **Ruiz** para Windows y Android (`com.ruiz.rsdeck`).

### Principales características e ingeniería
- **Ecosistema unificado PC + Android (`RSDeck`):**
  - Agente nativo de escritorio sobre `.NET 10` (`RSDeckAgent.exe`) con icono en la bandeja del sistema, inicio con Windows y editor visual web en `http://127.0.0.1:8765`.
  - Aplicación Android (`com.ruiz.rsdeck`, Android 5.0 a Android 15) firmada con certificado oficial RSA-4096 (`CN=Ruiz, OU=RSDeck Official`).
  - Instalador oficial para Windows (`RSDeck-1.0.0-win-x64-setup.exe`) con `RSDeck.apk` integrado para despliegue directo por USB sin descarga externa.
- **Diagnóstico y configuración automática del Firewall de Windows:**
  - Inspector en tiempo real de políticas y reglas entrantes (`WindowsFirewall.cs`) sin requerir ejecución como administrador para diagnosticar.
  - Autorización con un solo clic mediante elevación UAC (`--allow-firewall`) tanto desde el instalador como desde la interfaz web cuando `NotifyOnListen` está deshabilitado.
- **Conexión Wi-Fi 100% Offline y recuperación automática ante cambios de IP (DHCP):**
  - Esquema directo `rsdeck://pair` por código QR o pegado directo desde la pantalla sin conexión de la app Android.
  - Cifrado HTTPS con fijación estricta de certificado (*TLS certificate pinning* SHA-256) y comparación de tokens en tiempo constante.
  - Autodescubrimiento activo en la subred local `/24` (`autoSearch` habilitado por defecto) verificando criptográficamente la huella TLS del equipo cuando el router renueva su dirección IP.
- **Rendimiento y supervivencia en dispositivos móviles:**
  - Motor de localización bajo demanda (`lang-*.json`) para los 25 idiomas soportados, reduciendo en más del 93% el parseo inicial de JavaScript en el arranque del WebView.
  - Bloqueo Wi-Fi de baja latencia (`WIFI_MODE_FULL_LOW_LATENCY`) mientras el panel está activo.
  - Acceso directo a los ajustes de batería e inicio automático de Huawei EMUI (`PowerGenie`), Xiaomi MIUI, Samsung, OPPO/ColorOS y Vivo.
- **Catálogo completo:**
  - **162 widgets** y **33 plantillas** sobre cuadrícula `12 × 6`, pilas inteligentes (*Smart Stack*), zoom táctil a pantalla completa en cámaras, puente de portapapeles y notificaciones, Control Deck de audio/macros/OBS y monitoreo de sesiones de IA.
